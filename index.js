import { generateMnemonic,mnemonicToSeedSync } from 'bip39';
import { derivePath } from 'ed25519-hd-key';
import nacl from 'tweetnacl';
import { Keypair } from '@solana/web3.js';
import dotenv from 'dotenv';
dotenv.config();

const SOLANA_PRIVATE_KEY = process.env.SOLANA_PRIVATE_KEY;
const seed = Buffer.from(SOLANA_PRIVATE_KEY, 'hex');

const deriveTempWallet = (checkoutId) => {
    const path = `m/44'/501'/${checkoutId}'/0'`; // Derivation path for Solana
    const derivedSeed = derivePath(path, seed.toString("hex")).key;
    const secret = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey;
    const keypair = Keypair.fromSecretKey(secret);
    console.log(keypair.publicKey.toBase58());
    console.log(keypair.secretKey);
    return keypair;
}

const getTempWallet = (checkoutId) => {
    const tempWallet = deriveTempWallet(checkoutId);
    return tempWallet.publicKey.toBase58();
}
getTempWallet(1);


const generateCheckoutId = () => {
    const checkoutId = Math.floor(Math.random() * 1000000);
    console.log(checkoutId);
    return checkoutId;
}
generateCheckoutId();


const createCheckout = (amount,tokenSymbol,checkoutId,merchantId) => {
const tempWallet = getTempWallet(checkoutId);
const checkout = {
    amount: amount,
    tokenSymbol: tokenSymbol,
    tempWallet: tempWallet,
    checkoutId: checkoutId,
    merchantId: merchantId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: 'pending',
    transaction: null,
    transactionHash: null,
    transactionStatus: null,
    transactionError: null,
}
console.log(checkout);
}

const updateCheckout = (checkoutId,status,transaction,transactionHash,transactionStatus,transactionError) => {
    const checkout = {
        status: status,
        transaction: transaction,
        transactionHash: transactionHash,
        transactionStatus: transactionStatus,
        transactionError: transactionError,
    }
    console.log(checkout);
}

