/** A file the user picked from the device. */
export type PickedFile = {
  name: string;
  uri: string;
  /** In bytes; 0 when the system could not read it. */
  size: number;
  /** Empty when the system could not tell the type. */
  mimeType: string;
};
