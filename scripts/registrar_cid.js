const hre = require("hardhat");
const fs = require("fs");

async function main() {
  const cid = process.env.CID_IPFS;
  if (!cid) {
    throw new Error("Defina a variavel $env:CID_IPFS antes de executar.");
  }

  const info = JSON.parse(fs.readFileSync("docs/deploy-info.json", "utf8"));
  const [conjuge1] = await hre.ethers.getSigners();
  const contrato = await hre.ethers.getContractAt(
    "ContratoCasamento",
    info.enderecoContrato
  );

  const tx = await contrato.connect(conjuge1).atualizarCertidaoIPFS(cid);
  const recibo = await tx.wait();

  console.log("CID gravado on-chain com sucesso!");
  console.log("CID IPFS:", await contrato.cidCertidaoIPFS());
  console.log("Hash da Transacao:", tx.hash, "| Bloco:", recibo.blockNumber);

  info.cidCertidaoIPFS = cid;
  fs.writeFileSync("docs/deploy-info.json", JSON.stringify(info, null, 2));
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});