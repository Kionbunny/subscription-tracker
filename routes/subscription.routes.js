import { Router } from 'express'; // Router is a class library
// import authorize from '../middlewares/auth.middleware.js'
// import {
//     createSubscription,
//     getUserSubscriptions,
// } from '../controllers/subscription.controller.js'

const subscriptionRouter = Router();
// So “instance” here means:
// A concrete object created from a blueprint (class or factory function).
// Blueprint: Router (provided by Express)
// Instance: subscriptionRouter (created by calling Router())

subscriptionRouter.get('/', (req, res) => res.send({ title: 'GET all subscriptions' }));

subscriptionRouter.get('/:id', (req, res) => res.send({ title: 'GET subscription details' }));

// subscriptionRouter.post('/', authorize, createSubscription);
subscriptionRouter.post('/', (req, res) => {
    res.send({title : 'Create new subscription'});
})


subscriptionRouter.put('/:id', (req, res) => res.send({ title: 'UPDATE subscription' }));

subscriptionRouter.delete('/:id', (req, res) => res.send({ title: 'DELETE subscription' }));

// subscriptionRouter.get('/user/:id', authorize, getUserSubscriptions);

subscriptionRouter.put('/:id/cancel', (req, res) => res.send({ title: 'CANCEL subscription' }));

subscriptionRouter.get('/upcoming-renewals', (req, res) => res.send({ title: 'GET upcoming renewals' }));

export default subscriptionRouter;