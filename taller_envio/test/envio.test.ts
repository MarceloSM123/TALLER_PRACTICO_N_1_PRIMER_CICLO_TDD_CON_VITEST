import {describe, it, expect} from 'vitest';
import {calcularEnvio} from "../src/envio.js";

describe('calcularEnvio', () => {
  it('debe cobrar $5 para una compra de $20', () => {
    expect(calcularEnvio(20)).toBe(5);
  });
});