export function calcularEnvio(montoCompra: number): number {
  if (montoCompra >= 50) {
    return 0;
  } else {
    return 5; 
  }
}