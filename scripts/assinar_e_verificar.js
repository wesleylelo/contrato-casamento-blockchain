const hre = require("hardhat");
const fs = require("fs");
async function main() {
    const info = JSON.parse(fs.readFileSync("docs/deploy-info.json", "utf8"));
    const [conjuge1] = await hre.ethers.getSigners();
    const mensagem =
        `Certifico a autenticidade do Contrato de Casamento | ` +
        `Contrato: ${info.enderecoContrato} | CID IPFS: ${info.cidCertidaoIPFS}`;
    // Passo 1: Assinar digitalmente a mensagem
    const assinatura = await conjuge1.signMessage(mensagem);
    // Passo 2: Verificar a assinatura e recuperar o endereco autor
    const enderecoRecuperado = hre.ethers.verifyMessage(mensagem, assinatura);
    const valida = enderecoRecuperado.toLowerCase() ===
        conjuge1.address.toLowerCase();
    console.log("=== ASSINATURA DIGITAL E VERIFICACAO ===");
    console.log("Mensagem Assinada:\n ", mensagem);
    console.log("Assinatura (ECDSA):\n ", assinatura);
    console.log("Endereco Esperado (Conjuge 1):", conjuge1.address);
    console.log("Endereco Recuperado na Verificacao:", enderecoRecuperado);
    console.log("Resultado da Verificacao:", valida ? "VALIDA — AUTORIA COMPROVADA" : "INVALIDA");
}
main().catch((e) => { console.error(e); process.exitCode = 1; });