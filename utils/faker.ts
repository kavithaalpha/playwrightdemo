//faker library generates different data automatically

//faker v10 requires node.js 20 or above

//generate dynamic test data

//without faker             //with faker
//hardcoded data            Dyanmic data
//repeated values           Random values
//manual data creation      Automatic data generation
//Limited test scenarois    More test scenarios
//Duplicate data problem    Unique data

// Faker method	Purpose
// faker.person.firstName()	Generate first name
// faker.person.lastName()	Generate last name
// faker.person.fullname()  Generate full name
// faker.internet.email()	Generate email
// faker.internet.password()	Generate password
// faker.phone.number()	Generate phone number
// faker.location.city()	Generate city
// faker.company.name()	Generate company
// faker.number.int()	Generate random number
// faker.date.past()	Generate past date
// faker.location.zipcode()  Generate pin code


import{faker} from '@faker-js/faker';
import{fakerEN_IN} from '@faker-js/faker';

export const checkoutData = {
    firstname: faker.person.firstName(),
    lastname: faker.person.lastName(),
    Zipcode: faker.location.zipCode(),
    infirstname: fakerEN_IN.person.firstName(),
    inlastname: fakerEN_IN.person.lastName(),
    inZipcode: fakerEN_IN.location.zipCode()
};

const malenames = ['Anish','Bala','Shiva','Rajan','Stephen']
const femalenames= ['Anitha','Clara','Divya','Nilofer','Ramya']

export function arrcheckoutdata(sex: 'male' | 'female')
{
 const firstname = sex === "male"?
 fakerEN_IN.helpers.arrayElement(malenames):
  fakerEN_IN.helpers.arrayElement(femalenames)
}

