export const accretionShader = `#version 300 es
precision highp float;
uniform vec3 iResolution;
uniform float iTime;
out vec4 fragColor;

/*
    "Accretion" by @XorDev

    I discovered an interesting refraction effect
    by adding the raymarch iterator to the turbulence!
    https://x.com/XorDev/status/1936884244128661986
*/

vec4 tanhVec4(vec4 x) {
    vec4 e2x = exp(2.0 * x);
    return (e2x - 1.0) / (e2x + 1.0);
}

void mainImage(out vec4 O, vec2 I)
{
    //Raymarch depth
    float z = 0.0;
    //Step distance
    float d = 0.0;
    //Raymarch iterator
    float i = 0.0;
    //Turbulence iterator
    float j = 0.0;
    //Clear fragColor and raymarch 20 steps
    O = vec4(0.0);
    for(i = 0.0; i < 20.0; i += 1.0)
    {
        //Sample point (from ray direction)
        vec3 p = z*normalize(vec3(I+I,0.0)-iResolution.xyx)+0.1;
        
        //Polar coordinates and additional transformations
        p = vec3(atan(p.y/0.2,p.x)*2.0, p.z/3.0, length(p.xy)-5.0-z*0.2);
        
        //Apply turbulence and refraction effect
        d = 0.0;
        for(j = 1.0; j <= 7.0; j += 1.0)
        {
            p += sin(p.yzx*j+iTime+0.3*i)/j;
        }
            
        //Distance to cylinder and waves with refraction
        d = length(vec4(0.4*cos(p)-0.4, p.z));
        z += d;
        
        //Coloring and brightness
        O += (1.0+cos(p.x+i*0.4+z+vec4(6.0,1.0,2.0,0.0)))/d;
    }
    //Tanh tonemap
    O = tanhVec4(O*O/400.0);
}

void main() {
    vec4 color = vec4(0.0);
    mainImage(color, gl_FragCoord.xy);
    fragColor = color;
}
`;

