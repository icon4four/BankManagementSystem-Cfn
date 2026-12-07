import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";

interface LambdaConfig {
    name: string;
    entry: string;
    handler: string;
}

const lambdas: LambdaConfig[] = [
    {
        name: "DeleteCustomer",
        entry: "src/lambda/customers/deleteCustomer.ts",
        handler: "deleteCustomer"
    },
    {
        name: "GetTransactionByAccount",
        entry: "src/lambda/transactions/getTransactionByAccount.ts",
        handler: "GetTransactionByAccount"
    },
    {
        name: "DeleteAccount",
        entry: "src/lambda/accounts/deleteAccount.ts",
        handler: "DeleteAccount"
    },
    {
        name: "AccountMaintenance",
        entry: "src/lambda/maintenance/accountMaintenance.ts",
        handler: "AccountMaintenance"
    },
    {
        name: "GetAccountById",
        entry: "src/lambda/accounts/getAccountById.ts",
        handler: "GetAccountById"
    },
    {
        name: "CreateAccount",
        entry: "src/lambda/accounts/createAccount.ts",
        handler: "createAccount"
    },
    {
        name: "CreateCustomer",
        entry: "src/lambda/customers/createCustomer.ts",
        handler: "createCustomer"
    },
    {
        name: "Transactions",
        entry: "src/lambda/transactions/transactions.ts",
        handler: "Transactions"
    },
    {
        name: "GetTransactionById",
        entry: "src/lambda/transactions/getTransactionById.ts",
        handler: "GetTransactionById"
    },
    {
        name: "GetCustomers",
        entry: "src/lambda/customers/getCustomers.ts",
        handler: "getCustomers"
    },
    {
        name: "GetCustomerById",
        entry: "src/lambda/customers/getCustomerById.ts",
        handler: "getCustomerById"
    },
    {
        name: "LoginCustomer",
        entry: "src/lambda/login/loginCustomer.ts",
        handler: "loginCustomer"
    },
    {
        name: "GetTransactions",
        entry: "src/lambda/transactions/getTransactions.ts",
        handler: "GetTransactions"
    },
    {
        name: "EditAccount",
        entry: "src/lambda/accounts/editAccount.ts",
        handler: "EditAccount"
    },
    {
        name: "EditCustomer",
        entry: "src/lambda/customers/editCustomer.ts",
        handler: "editCustomer"
    },
    {
        name: "GetAccounts",
        entry: "src/lambda/accounts/getAccounts.ts",
        handler: "GetAccounts"
    }
];

const outputDirectory = "lambda-artifacts";

// Remove previous Lambda build artifacts
fs.rmSync(outputDirectory, {
    recursive: true,
    force: true
});

// Build each Lambda separately
for (const lambda of lambdas) {
    const lambdaDirectory = path.join(
        outputDirectory,
        lambda.name
    );

    fs.mkdirSync(lambdaDirectory, {
        recursive: true
    });

    await build({
        entryPoints: [lambda.entry],
        outfile: path.join(
            lambdaDirectory,
            `${lambda.handler}.js`
        ),
        bundle: true,
        platform: "node",
        target: "node24",
        format: "cjs",
        sourcemap: false,
        minify: false
    });

    console.log(`Built: ${lambda.name}`);
}

console.log("\nAll 16 Lambda functions built successfully.");
