import Benchmark from "benchmark";
import { compiler } from "./the-super-tiny-compiler.js";

const suit = new Benchmark.Suite();
const inputs = [
  "(add 1 2)",
  "(add 2 (subtract 4 1))",
  "(subtract (add 0 1) 4)",
  "(subtract (add 0 1) (pow 5 2))",
  "(subtract (add 0 1) (pow 5 (add 1 1)))",
];

inputs.forEach((input) => suit.add(input, () => compiler(input)));

suit
  .on("cycle", (event) => {
    console.log(String(event.target));
  })
  .on("complete", () => {
    console.log(`Fastest is ${suit.filter("fastest").map("name")}`);
  })
  .run();
