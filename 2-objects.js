
const o = new Object()
o.firstName = 'Jordan'
o.lastName = 'Hayashi'
o.isTeaching = true
o.greet = function() { console.log('Hello!') }

//console.log(JSON.stringify(o))
//console.log(o);

const o2 = {}
o2['firstName'] = 'Jordan'
const a = 'lastName'
o2[a] = 'Hayashi'

const o3 = {
  firstName: 'Jordan',
  lastName: 'Hayashi',
  greet: function() {
    console.log('hi')
  },
  address: {
    street: "Main st.",
    number: '111'
  }
}
// console.log(o);
// console.log(o2);
// console.log(o3);
// console.log(o3[1]);
o.greet();
console.log(o3.address.number);
// see 3-objectsMutation.js for more objects
