function isPalindrome(str){
    str = str.toLowerCase();
    let initialIndice = str.length - 1;
    let cleanStr = "";
    let strReversed = "";

    for (let i = initialIndice; i >= 0; i--) {
        if (str[i] != " "){
            cleanStr += str[i];
        }
    }

    for (let i = cleanStr.length - 1; i >= 0; i--) {
        strReversed += cleanStr[i];
    }

    if (cleanStr == strReversed) {
        return true
    }

    return false;
}


function arrayMaxMin(arr){
    let min = arr[0];
    let max = arr[0];

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] > max) {
            max = arr[i];
        }

        if (arr[i] < min) {
            min = arr[i];
        }
    }

    return [min,max];
}
