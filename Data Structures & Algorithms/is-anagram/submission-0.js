class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {

        if(s.length != t.length)
            return false
        
        let hashMap = new Map()

        for(let i =0; i < s.length; i++){

            //element already in the hashMap
            //imagine s == abc
            if(hashMap.has(s[i])){
                let updatedValue = hashMap.get(s[i]) + 1
                hashMap.set(s[i], updatedValue)

            } else {
                hashMap.set(s[i], 1)
            }

            if(hashMap.has(t[i])){
                let updatedValue = hashMap.get(t[i]) - 1
                hashMap.set(t[i], updatedValue)
            }else{
                hashMap.set(t[i], -1)
            }    
        }

        for(const value of hashMap.values()){
            if(value != 0){
                return false 
            }
        }

        return true


    }
}
