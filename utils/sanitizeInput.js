import sanitizeHtml from 'sanitize-html'

export function sanitizeInput(data){
    const sanitizedObj ={}
    for (const [key, value] of Object.entries(data)){
        if(typeof value === 'string'){
            sanitizedObj[key] = sanitizeHtml(value, { allowedTags: ['b'], allowedAttributes: {}})
        } else {
            sanitizedObj[key] = value
        }
    }

    return sanitizedObj
}