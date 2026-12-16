import type {SceneData} from '../src/contracts';
export const fixture:SceneData={
  version:1,obstacles:[{name:'Visitor',x:0,y:4,radius:.38}],tracks:[],matrices:[],
  lights:[{name:'Counter',position:[0,1,3],rgb:[1,.6,.4],energy:100,size:1}],
  surfaces:[{name:'Basalt',rgb:[.16,.3,.4],emission:0,metallic:0,alpha:1,roughness:.45,pixel:.07}],
  parts:[{name:'Ground',group:'City',min:[-4,-2,0],step:[.001,.001,.001],vertices:4,faces:2,track:-1,
    xyz:new Uint16Array([0,0,0,8000,0,0,8000,25000,0,0,25000,0]),indices:new Uint16Array([0,1,2,0,2,3]),materials:new Uint16Array(2)}]
};
