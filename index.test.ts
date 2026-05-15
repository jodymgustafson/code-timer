import { faker } from "@faker-js/faker";
import { timer, timerAsync } from "./index.js";

describe("timer", () => {
  it("should time a function", () => {
    const value = faker.string.alphanumeric();
    let t: number | undefined;
    let r: string | undefined;
    expect(
      timer(
        () => value,
        (time, result) => {
          t = time;
          r = result;
        },
      ),
    ).toEqual(value);

    expect(t).toBeDefined();
    expect(r).toEqual(value);
  });

  it("should time an async function", async () => {
    const value = faker.string.alphanumeric();
    let t: number | undefined;
    let r: string | undefined;
    await expect(
      timerAsync(
        async () => value,
        (time, result) => {
          t = time;
          r = result;
        },
      ),
    ).resolves.toEqual(value);

    expect(t).toBeDefined();
    expect(r).toEqual(value);
  });
});
