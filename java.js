let people = [];

function allfruits() {
  document.querySelector('tbody').innerHTML = '';

  for (let i = 0; i <= people.length; i++) {
    document.querySelector('tbody').innerHTML += `<tr>
                                 <th class="text-center">${people[i].ism}</th>
                                 <th class="text-center">${people[i].lastname}</th>
                                 <th class="text-center">${people[i].yosh}</th>
                                 <th class="text-center">${people[i].adres}</th>
                                 <th class="text-center">${people[i].taom}</th> 
                                </tr>`;
  }
}
allfruits();

function addfruittable() {
  let ism = document.getElementById('name').value;
  let lastname = document.getElementById('firstname').value;
  let yosh = document.getElementById('age').value;
  let adres = document.getElementById('Adres').value;
  let taom = document.getElementById('taom').value;
  let table = document.getElementById('table');
  table.style.display = 'block';

  if (
    ism.length > 0 &&
    lastname.length > 0 &&
    yosh.length > 0 &&
    adres.length > 0 &&
    taom.length > 0
  ) {
    let newobj = {
      ism,
      lastname,
      yosh,
      adres,
      taom,
    };
    people.push(newobj);
    allfruits();
  } else {
    alert('Hamasini kiriting');
  }
}
