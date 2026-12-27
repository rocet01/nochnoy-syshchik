// Координаты отсчитываются от лап. Примерка и комната используют одинаковые позы.
function oval(x,y,rx,ry,c){
 for(let j=-ry;j<=ry;j++){let r=Math.floor(rx*Math.sqrt(1-(j/(ry+.24))**2));R(x-r,y+j,r*2+1,1,c)}
}
