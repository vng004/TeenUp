import routeClass from "./class.js";
import routeParent from "./parents.js";
import routeStudent from "./student.js";
import routeSubscription from "./subscription.js";

export const router = (app) => {
    app.use("/api/parents", routeParent)
    app.use("/api/students", routeStudent)
    app.use("/api/classes", routeClass)
    app.use("/api/subscriptions", routeSubscription)
}