declare interface IInputDemoCommandSetStrings {
  Command1: string;
  Command2: string;
}

declare module 'InputDemoCommandSetStrings' {
  const strings: IInputDemoCommandSetStrings;
  export = strings;
}
