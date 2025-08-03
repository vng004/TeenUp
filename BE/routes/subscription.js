import { Router } from "express";
import { createSubscription, getSubscriptionById, useSubscription, getSubscription } from "../controllers/subscription.js ";
import { validBodyRequest } from "../middleware/validBodyRequest.js";
import subscriptionValidation from "../validations/subscription.js";

const routeSubscription = Router()

routeSubscription.get('/', getSubscription)
routeSubscription.get('/:id', getSubscriptionById)
routeSubscription.patch('/:id/use', useSubscription)

routeSubscription.use(validBodyRequest(subscriptionValidation))
routeSubscription.post('/', createSubscription)

export default routeSubscription