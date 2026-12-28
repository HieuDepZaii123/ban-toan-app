export declare function tarHeader(name: string, size: number, mode: number): Buffer;
export declare function readTar(source: AsyncIterable<Buffer>): AsyncGenerator<{
  name: string;
  mode: number;
  size: number;
  chunks: AsyncGenerator<Buffer>;
}>;
