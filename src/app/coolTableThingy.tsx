"use cache";

import { Suspense } from "react";
import { mappingV1, recursiveRecordWalk } from "./mapping";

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
  recursiveRecordWalk({map: coolRecordThingy, cb: ((data) => {
    mappingV1(data);
  }), data: rwwState, depth: 0});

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
