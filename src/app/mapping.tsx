export type RecursiveRecordWalkCallbackProps = {
  map: Record<keyof any, any>,
  key: keyof any,
  depth: number,
  data: any
};
export type RecursiveRecordWalkCallback = 
  null | (
  ({map, key, depth, data}: RecursiveRecordWalkCallbackProps) => void
);
export type RecursiveRecordWalkProps = {
  map: Record<keyof any, any>,
  cb: RecursiveRecordWalkCallback,
  depth: number,
  data: any
};

export function recursiveRecordWalk({
  map, cb = null, data = null, depth = 0
}: RecursiveRecordWalkProps
): void {
  for (const key of Object.keys(map)) {
    if (cb !== null)
      cb({
        map: map,
        key: key,
        depth: depth,
        data: data
      });

    if (typeof map[key] === "object")
      recursiveRecordWalk({
        map: map[key],
        cb: cb,
        data: data,
        depth: depth+1}
      );
  }
}

export function mappingV1 (
  {map, key, depth, data}: RecursiveRecordWalkCallbackProps
): void {
  const elementKey: string = crypto.randomUUID();

  let element: React.ReactNode = <></>;

  if (typeof map[key] !== "object") {
    element =
      <span key={elementKey}>
        <strong>{`${(key.toString())}: `}</strong>{`${map[key]}`}<br />
      </span>;
  } else {
    const headerLevel: number = (depth <= 5 && depth >= 0) ? depth + 1 : 6;
    const headerContents: string = `${key.toString()[0].toLocaleUpperCase()}${key.toString().slice(1)}`;

    switch (headerLevel) {
      case 1:
        element = <h1 key={elementKey}>{headerContents}</h1>;
        break;
      case 2:
        element = <h2 key={elementKey}>{headerContents}</h2>;
        break;
      case 3:
        element = <h3 key={elementKey}>{headerContents}</h3>;
        break;
      case 4:
        element = <h4 key={elementKey}>{headerContents}</h4>;
        break;
      case 5:
        element = <h5 key={elementKey}>{headerContents}</h5>;
        break;
      case 6:
        element = <h6 key={elementKey}>{headerContents}</h6>;
        break;
      default:
        element = <h6 key={elementKey}>{headerContents}</h6>;
        break;
    }
  }

  data.output.push(element);
}
