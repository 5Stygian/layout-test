"use cache";

import { Suspense } from "react";

const coolRecordThingy = {
  entry1: {
    thingy1: "Jello",
    thingy2: 42
  },
  entry2: {
    wrapperValue: false,
    innerEntry: {
      majingy1: "world",
      majingy2: 69
    },
    otherWrapperValue: true
  },
  entry3: {
    stack: [
      "Jello",
      ", ",
      "world!",
      {
        superDuperNested: "i sure am!"
      }
    ]
  }
};

export default async function CoolTableThingy() {
  const rwwState: Record<string, Array<React.ReactNode>> = { output: [] };
  recursiveRecordWalk(coolRecordThingy, (map, key, depth, state): void => {
    const elementKey: string = crypto.randomUUID();

    let element: React.ReactNode = <></>;

    if (typeof map[key] !== "object") {
      element =
        <span key={elementKey}>
          <strong>{`${key}: `}</strong>{`${map[key]}`}<br />
        </span>;
    } else {
      const headerLevel: number = (depth <= 5 && depth >= 0) ? depth + 1 : 6;
      const headerContents: string = `${key[0].toLocaleUpperCase()}${key.slice(1)}`;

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

    state.output.push(element);
  }, rwwState);

  console.log(rwwState);

  return (
    <Suspense fallback="...">
      <div>
        {
          rwwState.output.map((it): React.ReactNode => {
            return it;
          })
        }
      </div>
    </Suspense>
  );
}

type RecordKey = string | number | symbol;
type RecursiveRecordWalkCallback<
  K extends RecordKey, V
> = 
  null | (
  (map: Record<K, V>, key: K, itrDepth: number, state: any) => void
);

function recursiveRecordWalk<K extends RecordKey, V>(
  map: Record<K, V>,
  cb: RecursiveRecordWalkCallback<K, V> = null,
  state: any = null,
  itrDepth: number = 0
): void {
  for (const key of Object.keys(map)) {
    if (cb !== null)
      cb(map, key as K, itrDepth, state);

    if (typeof map[key as K] === "object")
      recursiveRecordWalk(map[key as K] as Record<K, V>, cb, state, itrDepth+1);
  }
}
