const LOGIN_TEST_DATA = {

validCredential:{
username:'tomsmith',
password:'SuperSecretPassword!'
},

invalidPasswordCredential:{
username:'tomsmith',
password:'Password!'
},

invalidUsernameCredential:{
username:'tomholland',
password:'Password!'
},

expectedMessage:{
loginSuccess:'You logged into a secure area!',
logoutSuccess:'You logged out of the secure area!',
invalidPassword:'Your password is invalid!',
invalidUsername:'Your username is invalid!'
}

};

module.exports = { LOGIN_TEST_DATA };
