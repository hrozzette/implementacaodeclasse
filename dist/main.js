import Corrente from "./Corrente.js";
import Poupanca from "./Poupanca.js";
let felisbertoCorrente = new Corrente(`Felisberto Felis`, 1000, 0.08);
felisbertoCorrente.depositar(200);
felisbertoCorrente.getTaxaManuntencao();
felisbertoCorrente.sacar(2000);
felisbertoCorrente.recuperarSaldo();
let joselitoPoupanca = new Poupanca(`Joselito Rodrigues`, 200, 0.06);
joselitoPoupanca.depositar(75.12);
joselitoPoupanca.renderJuros();
joselitoPoupanca.sacar(100);
joselitoPoupanca.recuperarSaldo();
//# sourceMappingURL=main.js.map