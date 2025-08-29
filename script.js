//vegetariano?

let vegetariano = prompt('voce é vegetariano? (s/n)')
//opcoes do nosso lanche
let pao 
let proteina
let salada
let lanche

if(vegetariano === 's'){
    //menu vegetriano
    pao = Number(prompt('1- gergelin 2- 3queijos 3- italiano'))
    switch (pao) {
        case 1:
            lanche = 'gergelin'
            break;
        case 2:
            lanche = '3 queijos'
            break;
        case 3:
            lanche = 'italiano'
            break;
    
        default:
            alert('código do pao invalido')
            break;
    }
    proteina = Number(prompt('1- hamburguer soja 2- tofu 3- batata'))
    switch (proteina) {
        case 1:
            lanche += ' + hamburguer soja'
            break;
        case 2:
            lanche += ' + hamburguer tofu'
            break;
        case 3:
            lanche += ' + hamburguer batata'
            break;
    
        default:
            alert('código da proteina invalido')
            break;
    }
    salada = Number(prompt('1- alface 2- repolho 3- beterraba'))
    switch (salada) {
        case 1:
            lanche += ' + alface'
            break;
        case 2:
            lanche += ' + repolho'
            break;
        case 3:
            lanche += ' + beterraba'
            break;
    
        default:
            alert('código da salada invalido')
            break;
    }
}else{
    //menu normal
    pao = Number(prompt('1- gergelin 2- 3queijos 3- italiano'))
    switch (pao) {
        case 1:
            lanche = 'gergelin'
            break;
        case 2:
            lanche = '3 queijos'
            break;
        case 3:
            lanche = 'italiano'
            break;
    
        default:
            alert('código do pao invalido')
            break;
    }
    proteina = Number(prompt('1- hamburguer frango 2- carne normal 3- peixe'))
    switch (proteina) {
        case 1:
            lanche += ' + hamburguer frango'
            break;
        case 2:
            lanche += ' + hamburguer carne normal'
            break;
        case 3:
            lanche += ' + hamburguer peixe'
            break;
    
        default:
            alert('código da proteina invalido')
            break;
    }
    salada = Number(prompt('1- alface 2- repolho 3- beterraba'))
    switch (salada) {
        case 1:
            lanche += ' + alface'
            break;
        case 2:
            lanche += ' + repolho'
            break;
        case 3:
            lanche += ' + beterraba'
            break;
    
        default:
            alert('código da salada invalido')
            break;
    }

}

alert('seu lanche é: ' + lanche)