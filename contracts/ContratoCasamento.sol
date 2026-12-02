// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title Contrato Inteligente de Registro de Casamento
/// @notice Registra a uniao entre duas carteiras com vinculo a certidao no IPFS
contract ContratoCasamento {
    address public conjuge1;
    address public conjuge2;
    string public nomeConjuge1;
    string public nomeConjuge2;
    string public regimeBens;
    string public cidCertidaoIPFS;
    uint256 public dataRegistro;
    bool public confirmadoConjuge1;
    bool public confirmadoConjuge2;
    bool public casamentoAtivo;

    event CasamentoProposto(
        address indexed conjuge1,
        address indexed conjuge2,
        string regimeBens,
        uint256 dataRegistro
    );
    event CasamentoConfirmado(
        address indexed conjuge,
        uint256 timestamp,
        bool casamentoAtivo
    );
    event CertidaoIPFSAtualizada(
        address indexed autor,
        string novoCid,
        uint256 timestamp
    );

    modifier apenasConjuges() {
        require(
            msg.sender == conjuge1 || msg.sender == conjuge2,
            "Apenas os conjuges podem executar esta acao."
        );
        _;
    }

    constructor(
        address _conjuge2,
        string memory _nomeConjuge1,
        string memory _nomeConjuge2,
        string memory _regimeBens,
        string memory _cidInicial
    ) {
        require(_conjuge2 != address(0), "Endereco do conjuge 2 invalido.");
        require(_conjuge2 != msg.sender, "Os conjuges devem ter carteiras distintas.");

        conjuge1 = msg.sender;
        conjuge2 = _conjuge2;
        nomeConjuge1 = _nomeConjuge1;
        nomeConjuge2 = _nomeConjuge2;
        regimeBens = _regimeBens;
        cidCertidaoIPFS = _cidInicial;
        dataRegistro = block.timestamp;
        confirmadoConjuge1 = true;
        confirmadoConjuge2 = false;
        casamentoAtivo = false;

        emit CasamentoProposto(conjuge1, conjuge2, regimeBens, dataRegistro);
    }

    /// @notice Permite que o segundo conjuge confirme e ative o casamento
    function confirmarCasamento() external {
        require(msg.sender == conjuge2, "Apenas o conjuge 2 pode confirmar.");
        require(!confirmadoConjuge2, "Casamento ja foi confirmado.");

        confirmadoConjuge2 = true;
        casamentoAtivo = true;

        emit CasamentoConfirmado(msg.sender, block.timestamp, casamentoAtivo);
    }

    /// @notice Vincula ou atualiza o CID da certidao armazenada no IPFS
    function atualizarCertidaoIPFS(string memory _novoCid) external apenasConjuges {
        require(bytes(_novoCid).length > 0, "O CID nao pode ser vazio.");
        cidCertidaoIPFS = _novoCid;

        emit CertidaoIPFSAtualizada(msg.sender, _novoCid, block.timestamp);
    }

    /// @notice Retorna o resumo completo do registro na blockchain
    function obterResumoCasamento()
        external
        view
        returns (
            string memory,
            string memory,
            string memory,
            string memory,
            uint256,
            bool
        )
    {
        return (
            nomeConjuge1,
            nomeConjuge2,
            regimeBens,
            cidCertidaoIPFS,
            dataRegistro,
            casamentoAtivo
        );
    }
}