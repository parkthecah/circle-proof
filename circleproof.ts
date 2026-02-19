const circleY = function (centerx: number, centery: number, radius: number) {
  return [
    (x: number) => {
      return (
        centery -
        Math.sqrt(-(centerx ** 2) + 2 * centerx * x + radius ** 2 - x ** 2)
      );
    },
    (x: number) => {
      return (
        centery +
        Math.sqrt(-(centerx ** 2) + 2 * centerx * x + radius ** 2 - x ** 2)
      );
    },
  ];
};

const circleEdges = function (centerx: number, radius: number) {
  return [centerx - radius, centerx + radius]; // y = centery
};

function getRandom(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function main() {
  const centerx = getRandom(-15, 15);
  const centery = getRandom(-15, 15);
  const radius = getRandom(1, 100);

  let result = 0;

  const equation = circleY(centerx, centery, radius);
  const edges = circleEdges(centerx, radius);

  for (let x = edges[0]; x < edges[1]; x += 0.01) {
    result += equation[1](x) - equation[0](x);
  }

  result /= 100;

  const areaequation = Math.PI * radius ** 2;

  console.log("result: " + result);
  console.log("real: " + areaequation);
  console.log("difference: " + Math.abs(result - areaequation));
  console.log(
    "error: " + 100 * (Math.abs(result - areaequation) / areaequation) + "%\n",
  );

  return {
    result: result,
    real: areaequation,
    difference: Math.abs(result - areaequation),
    error: Math.abs(result - areaequation) / areaequation,
  };
}

let avgdiff = 0;
let avgerr = 0;

for (let i = 0; i < 20; i++) {
  avgdiff += main().difference;
  avgerr += main().error;
}

avgdiff /= 20;
avgerr /= 20;

console.log("\n---\n\nAVERAGE OF 20 TRIALS:\n");

console.log("difference: " + avgdiff);
console.log("error: " + 100 * avgerr + "%");
