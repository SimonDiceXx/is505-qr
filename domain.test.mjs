import {test} from 'node:test'
import assert from 'node:assert/strict'
import {example,validate} from './server/domain.mjs'

test('Un evento no admite más entradas que su aforo',()=>{
  const lleno={...example,tickets:[...example.tickets,{id:'t2',eventId:'e1',name:'Segundo invitado',code:'EJEMPLO-02',checkedIn:false}]}
  assert.equal(validate(lleno),'No quedan cupos disponibles.')
})

test('El mismo código de entrada no puede emitirse dos veces',()=>{
  const duplicado={events:[{...example.events[0],capacity:5}],tickets:[example.tickets[0],{...example.tickets[0],id:'t2'}]}
  assert.equal(validate(duplicado),'Hay entradas duplicadas.')
})

test('Los datos de ejemplo son válidos',()=>{
  assert.equal(validate(example),undefined)
})