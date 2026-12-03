import { fetchInputByDay, logResult, measure } from "@/utils";
import { solve as solveOne } from "./one.ts";
import { solve as solveTwo } from "./two.ts";

const input = await fetchInputByDay(3);

logResult(measure(solveOne)(input));
logResult(measure(solveTwo)(input));
