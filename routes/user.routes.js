import {Router} from 'express'

const userRouter = Router()

userRouter.use("/users", userRouter);

userRouter.get('/', (req,res) => {
    res.send({title : "Get All users"});
})

userRouter.get('/:id',(req,res) => {
    res.send({title : "Get User ID"});
})

userRouter.post('/', (req,res) => {
    res.send({title : "Create User"});
})
userRouter.put('/:id',(req,res) => {
    res.send({title : "Update User"});
})

userRouter.delete('/:id',(req,res) => {
    res.send({title : "Delete User"});
})

export default userRouter;

