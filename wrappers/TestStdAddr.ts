import { Address, beginCell, Cell, Contract, contractAddress, ContractProvider, Sender, SendMode } from '@ton/core';

export type TestStdAddrConfig = {};

export function testStdAddrConfigToCell(config: TestStdAddrConfig): Cell {
    return beginCell().endCell();
}

export class TestStdAddr implements Contract {
    constructor(readonly address: Address, readonly init?: { code: Cell; data: Cell }) {}

    static createFromAddress(address: Address) {
        return new TestStdAddr(address);
    }

    static createFromConfig(config: TestStdAddrConfig, code: Cell, workchain = 0) {
        const data = testStdAddrConfigToCell(config);
        const init = { code, data };
        return new TestStdAddr(contractAddress(workchain, init), init);
    }

    async send(provider: ContractProvider, via: Sender, value: bigint, body: Cell) {
        await provider.internal(via, {
            value,
            sendMode: SendMode.PAY_GAS_SEPARATELY,
            body,
        });
    }
}
