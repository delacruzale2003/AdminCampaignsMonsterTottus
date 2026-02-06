declare module 'qrcode' {
  const toDataURL: (text: string) => Promise<string>;
  export { toDataURL };
}
