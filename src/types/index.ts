interface FormDataValue {
  uri: string;
  name: string;
  type: string;
}

export interface FormDataType {
  append(name: string, value: FormDataValue | string, fileName?: string): void;
}

export interface Reference {
  name: string;
  mobile: string;
}
