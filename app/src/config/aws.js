import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { env } from "./env.js";

export const dynamoClient = new DynamoDBClient({
  region: env.AWS_REGION,
});
