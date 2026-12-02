"use client";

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

export default function CoolTableThingy() {
  const rrwData = { loggedMap: false };
  recursiveRecordWalk<string, any>(coolRecordThingy, (map, key, itrDepth, data): void => {
    if (!data.loggedMap) {
      console.log(map, "\n");
      data.loggedMap = true;
    }

    console.log(itrDepth, key);
  }, rrwData);

  return (
    <table>
      <tbody>
      </tbody>
    </table>
  );
}

type RecordKey = string | number | symbol;
type RecursiveRecordWalkCallback<
  K extends RecordKey, V
> = 
  null | (
  (map: Record<K, V>, key: K, itrDepth: number, data: any) => void
);

function recursiveRecordWalk<K extends RecordKey, V>(
  map: Record<K, V>,
  cb: RecursiveRecordWalkCallback<K, V> = null,
  data: any = null,
  itrDepth: number = 0
): void {
  for (const key of Object.keys(map)) {
    if (cb !== null)
      cb(map, key as K, itrDepth, data);

    if (typeof map[key as K] === "object")
      recursiveRecordWalk(map[key as K] as Record<K, V>, cb, data, itrDepth+1);
  }
}
