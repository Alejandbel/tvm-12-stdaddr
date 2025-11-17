import { Blockchain } from '@ton/sandbox';
import { beginCell, toNano } from '@ton/core';
import { TestStdAddr } from '../wrappers/TestStdAddr';
import '@ton/test-utils';
import { compile } from '@ton/blueprint';

describe('TestStdAddr', () => {
    it('should use new opcode', async () => {
        const code = await compile('TestStdAddr');
        const blockchain = await Blockchain.create();

        const deployer = await blockchain.treasury('deployer');

        const contract = blockchain.openContract(TestStdAddr.createFromConfig({}, code));

        const { transactions } = await contract.send(
            deployer.getSender(),
            toNano(0.1),
            beginCell().storeAddress(deployer.address).endCell(),
        );
        expect(transactions).toHaveTransaction({
            from: deployer.address,
            to: contract.address,
            deploy: true,
            success: true,
            exitCode: 0,
        });
    });
});
