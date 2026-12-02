const hre = require("hardhat");
const fs = require("fs");
async function main() {
    const info = JSON.parse(fs.readFileSync("docs/deploy-info.json", "utf8"));
    const [, conjuge2] = await hre.ethers.getSigners();
    const contrato = await hre.ethers.getContractAt(
        "ContratoCasamento",
        info.enderecoContrato
    );
    console.log("=== INTERACAO COM O CONTRATO ===");
    console.log("Executando confirmarCasamento() como Conjuge 2:",
        conjuge2.address);
    const tx = await contrato.connect(conjuge2).confirmarCasamento();
    const recibo = await tx.wait();
    console.log("Transacao confirmada! Hash:", tx.hash);
    console.log("Bloco:", recibo.blockNumber, "| Status:", recibo.status === 1 ?
        "Sucesso" : "Falha");
    const resumo = await contrato.obterResumoCasamento();
    console.log("Resumo On-Chain:", {
        nomeConjuge1: resumo[0],
        nomeConjuge2: resumo[1],
        regimeBens: resumo[2],
        cidCertidaoIPFS: resumo[3],
        dataRegistro: new Date(Number(resumo[4]) * 1000).toISOString(),
        casamentoAtivo: resumo[5],
    });
}
main().catch((e) => { console.error(e); process.exitCode = 1; });