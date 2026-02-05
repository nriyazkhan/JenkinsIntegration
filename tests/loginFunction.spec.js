import {test,expect} from '@playwright/test' 
import { Login } from '../Pages/Login'
import { Logout } from '../Pages/Logout'

test('Login Function', async({page}) => {

    const logIn= new Login(page)
    await logIn.launchTo()
    await logIn.credentials('student', 'Password123')
    await logIn.clickButton()

    const logOut = new Logout(page)
    await logOut.verifyResult('Congratulations student. You successfully logged in!')
})