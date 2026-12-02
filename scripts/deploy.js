const hre = require("hardhat");
const fs = require("fs");
async function main() {
    const [conjuge1, conjuge2] = await hre.ethers.getSigners();
    const rede = await hre.ethers.provider.getNetwork();
    const nome1 = "Wesley Santos Bispo de Oliveira";
    const nome2 = "Tatiane de Oliveira Santos";
    const regime = "Comunhao Parcial de Bens";
    const cidInicial = "PENDENTE_UPLOAD_IPFS";
    console.log("=== DEPLOY DO CONTRATO DE CASAMENTO ===");
    console.log("Rede:", hre.network.name, "| Chain ID:",
        rede.chainId.toString());
    console.log("Conjuge 1 (Deployer):", conjuge1.address);
    console.log("Conjuge 2:", conjuge2.address);
    console.log("Parametros:", { nome1, nome2, regime, cidInicial });
    const Factory = await hre.ethers.getContractFactory("ContratoCasamento");
    const contrato = await Factory.connect(conjuge1).deploy(
        conjuge2.address, nome1, nome2, regime, cidInicial
    );
    await contrato.waitForDeployment();
    const endereco = await contrato.getAddress();
    const tx = contrato.deploymentTransaction();
    const recibo = await tx.wait();
    console.log("Endereco do Contrato:", endereco);
    console.log("Hash da Transacao:", tx.hash);
    console.log("Bloco:", recibo.blockNumber, "| Gas Usado:",
        recibo.gasUsed.toString());
    fs.writeFileSync("docs/deploy-info.json", JSON.stringify({
        rede: hre.network.name,
        chainId: rede.chainId.toString(),
        enderecoContrato: endereco,
        txHashDeploy: tx.hash,
        blocoDeploy: recibo.blockNumber,
        conjuge1: conjuge1.address,
        conjuge2: conjuge2.address,
        cidCertidaoIPFS: cidInicial
    }, null, 2));
}
main().catch((e) => { console.error(e); process.exitCode = 1; });