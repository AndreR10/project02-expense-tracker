import { ExpenseService } from "../services/expense.service.js";

import { expenseSchema } from "../validators/expense.validator.js";

import { successResponse } from "../middleware/response.middleware.js";

import { errorHandler } from "../middleware/error.middleware.js";

const service = new ExpenseService();

export const createExpense = async (event) => {
  try {
    const body = JSON.parse(event.body);

    expenseSchema.parse(body);

    const result = await service.create(body);

    return successResponse(201, result);
  } catch (error) {
    return errorHandler(error);
  }
};
