function once (func) 
{
    let done = false;
    return function()
    {
        if (!done)
        {
            done = true;
            return func.apply(this, arguments);
        }
        else
        {
            console.log("Already called once!");
        }
    };
}

let greetOnce = once(() => console.log('Welcome! You can only see this message once.'));
greetOnce();
greetOnce();
greetOnce();