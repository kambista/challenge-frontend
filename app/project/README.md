# Kambista exchange app

### Author: Samyr Alonso Pérez Quino (samuel.rnn31@gmail.com)

---

Proyecto creado con [Expo](https://expo.dev) (SDK 58, React Native 0.88, React 19 con React Compiler).

## Correr el app

El app usa módulos nativos que no vienen en Expo Go (`react-native-keyboard-controller`, `expo-file-system`, `expo-clipboard`), así que se corre como development build.

1. Instalar dependencias

   ```bash
   pnpm install
   ```

2. Compilar e instalar el development build (una vez, y otra vez cada vez que cambie una dependencia nativa)

   ```bash
   pnpm expo run:android
   # o
   pnpm expo run:ios
   ```

3. Iniciar el servidor de desarrollo

   ```bash
   pnpm expo start
   ```

> pnpm usa `nodeLinker: hoisted` (`pnpm-workspace.yaml`): con la estructura anidada de pnpm, las rutas de `node_modules` superan el límite de Windows al compilar Android.

## Decisiones técnicas

### Arquitectura

```
src/
  app/        rutas de Expo Router: solo componen features, sin lógica de negocio
  core/       lo global del app: estilos, fuentes, interop de NativeWind, sheet de errores
  features/   casos de uso (auth, onboarding, exchange, transactions, bank-accounts)
  entities/   datos y reglas de negocio (stores, tipos, validaciones, mocks)
  shared/     piezas genéricas: componentes base, hooks, API, utilidades
```

- Arquitectura feature-based, tomando conceptos de la clean architecture pero acotados y simplificados a un app de react-native.
- Una feature solo importa de `entities` y `shared`, nunca de otra feature; las rutas son las que combinan features.
- Las reglas de negocio (formato de DNI, celular, mayoría de edad, número de cuenta) viven en `entities/*/rules.ts` y sus mensajes en `entities/*/validation.ts`, para reutilizarlas en cualquier formulario.
- Imports siempre absolutos con `@/`, archivos en kebab-case y exports con nombre (salvo las rutas).

### Navegación

- **Expo Router** con rutas tipadas para mayor control y evitar usar utilidades.
- El acceso a rutas y "redirects" controlados con `Stack.Protected`.

### Estado

- **Zustand** con un patrón por store: el store sin funciones, un objeto `actions` y hooks selectores (`useTransactionQuote`, `useBankAccounts`, …), para que los componentes se suscriban solo a lo que leen.
- **Transacción en un store global** (`entities/transaction`): guarda la cotización, los datos del formulario, la constancia y el comprobante. La pantalla de éxito copia el estado al montarse y luego resetea el store, así la operación terminada no queda disponible para otra.
- Utilidad de booleanos local con `useBoolean` en lugar de `useState<boolean>`.

### Formularios

- **react-hook-form + yup**, con una configuración común (`shared/config/form.ts`): validación `onChange` y los errores aparecen con 250 ms de retraso para no mostrarlos mientras se escribe.
- Cada formulario tiene su esquema (`features/*/schemas`) y su hook (`use-*-form.ts`), el botón se habilita solo cuando el formulario es válido.

### API y errores

- Cliente **axios** (`shared/api/http-client.ts`) con base `https://api.kambista.com` y timeout de 10 s.
- Todos los errores se normalizan al formato `APIError` (se asume que todos los errores de API manejan una interfaz común), un error sin respuesta (sin conexión, timeout) termina en `UNEXPECTED_ERROR`.
- Las peticiones de la calculadora se hacen con debounce de 400 ms y se cancelan con `AbortController` cuando cambia el monto u operación, para que una respuesta vieja nunca pise a una nueva.

## Data y validación de errores

Salvo el tipo de cambio, no hay backend: la sesión, el perfil, las cuentas y el envío de la operación son mocks con 800 ms de latencia. Los errores simulados se ven en el sheet de errores, igual que los reales.

### Login

| Correo               | Contraseña    | Resultado                           |
| -------------------- | ------------- | ----------------------------------- |
| `user@kambista.com`  | `kambista123` | Inicia sesión y lleva al onboarding |
| `error@kambista.com` | cualquiera    | Error del servicio (`SERVER_ERROR`) |
| cualquier otro       | cualquiera    | "Credenciales incorrectas"          |

Validaciones: correo obligatorio y con formato válido; contraseña obligatoria.

### Onboarding (perfil)

Datos que disparan errores del mock:

| Dato                       | Resultado                           |
| -------------------------- | ----------------------------------- |
| DNI `12345678`             | "DNI en uso"                        |
| Celular `999999999`        | "Celular en uso"                    |
| DNI `00000000`             | Error del servicio (`SERVER_ERROR`) |
| Cualquier otro dato válido | Guarda el perfil                    |

### Calculadora

- El tipo de cambio y la cotización vienen de la API de Kambista (`/v1/exchange/kambista/current` y `/v1/exchange/calculates`).
- **Respaldo local:** el servicio de tipo de cambio llegó a caerse durante el desarrollo, así que se agregó un cálculo local para poder seguir probando el app. Si cualquiera de las dos llamadas falla (sin conexión, timeout o error del servicio), la app usa un tipo de cambio fijo (`FALLBACK_EXCHANGE_RATE` en `entities/exchange/constants.ts`: compra **3.40**, venta **3.46**) y devuelve la cotización con la misma forma que la API: siempre permite operar y no muestra ahorro. En ese caso no aparece el sheet de errores y la operación se puede iniciar normalmente.
- "Iniciar operación" se habilita solo con un monto mayor a 0 y una cotización válida.
- El campo de cupón no aplica descuentos.

### Operación

**Paso 1 · Completa los datos:** banco de origen, cuenta de destino y origen de fondos son obligatorios.

- Cuentas de destino de prueba (`entities/bank-account/mocks.ts`; solo aparecen las de la moneda que recibes):

  | Alias   | Banco      | Moneda  | Número       |
  | ------- | ---------- | ------- | ------------ |
  | Ahorros | Scotiabank | Soles   | `0001234444` |
  | Sueldo  | BCP        | Soles   | `1910004444` |
  | Dólares | Interbank  | Dólares | `8980004444` |

- **Agregar cuenta** (desde el selector de cuenta de destino): tipo de cuenta, entidad financiera, moneda, número (solo dígitos), alias y la declaración "esta cuenta es mía" son obligatorios. Si la cuenta nueva es de la moneda que recibes, queda seleccionada; si es de la otra moneda, solo se guarda.

**Paso 2 · Transfiere a Kambista:** muestra la cuenta de Kambista del banco de origen y la moneda que envías. Hay cuentas en BCP, Interbank, BBVA y Scotiabank (soles y dólares); para cualquier otro banco se muestra la de Interbank.

**Paso 3 · Envía tu constancia:**

| Archivo                                | Resultado                                         |
| -------------------------------------- | ------------------------------------------------- |
| Imagen, PDF, DOC o DOCX de hasta 10 MB | Envía la operación y lleva a la pantalla de éxito |
| Archivo de más de 10 MB                | "El archivo supera los 10 Mb"                     |
| Sin archivo                            | El botón queda deshabilitado                      |

La pantalla de éxito muestra un código de seguimiento aleatorio (`km` + 7 caracteres) y un tiempo de espera de 15 min.
