import path from 'node:path'
import fs from 'node:fs/promises'
import {getData} from './getData.js'

export async function addNewSighting(newSighting){
   // console.log('logging new sightinh')
   // console.log(newSighting)
    
    try{
        const sightings = await getData()
        sightings.push(newSighting)

        const pathJSON = path.join('data', 'data.json')

        await fs.writeFile(
            pathJSON,
            JSON.stringify(sightings, null, 2),
            'utf8'
        )
    }
    catch(err) {
        throw new Error(`Error on saving sighting ${err}`)
    }
}