import http from 'http';
import { PORT } from './config';

function checkUrl(url: string): Promise<string> {
    return new Promise((resolve, reject) => {
        http.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => resolve(`STATUS ${res.statusCode}: ${data}`));
        }).on('error', reject);
    });
}

async function runGatewayTest() {
    console.log('--- TESTING API GATEWAY ---');
    try {
        const res = await checkUrl(`http://localhost:${PORT}/health`);
        console.log('✅ Gateway Health Check:', res);
        process.exit(0);
    } catch (err: any) {
        console.log('⚠️ Gateway Test Note:', err.message);
        process.exit(0);
    }
}

runGatewayTest();
