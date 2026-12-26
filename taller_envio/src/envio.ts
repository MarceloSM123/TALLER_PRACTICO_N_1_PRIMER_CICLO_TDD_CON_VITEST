export function calcularEnvio(montoCompra: number): number {
 if(montoCompra < 0) {  
    throw new Error ('ERROR');
 }
 
    if (montoCompra >= 50 && montoCompra <= 100) {
    return 3;
  } 
 else if (montoCompra > 100) {
    return 0;
  }
  
  else {
    return 5;
  }
}