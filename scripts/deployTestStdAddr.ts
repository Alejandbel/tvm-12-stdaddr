import { beginCell, toNano } from '@ton/core';
import { TestStdAddr } from '../wrappers/TestStdAddr';
import { compile, NetworkProvider } from '@ton/blueprint';

export async function run(provider: NetworkProvider) {
    const testStdAddr = provider.open(TestStdAddr.createFromConfig({}, await compile('TestStdAddr')));

    await testStdAddr.send(provider.sender(), toNano('0.05'), beginCell().storeAddress(testStdAddr.address).endCell());

    await provider.waitForDeploy(testStdAddr.address);
}
