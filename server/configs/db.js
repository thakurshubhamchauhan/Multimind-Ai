import {neno} from '@neondatabase/serverless'

const sql = neno(`${process.env.DATABASE_URL}`);

export default sql