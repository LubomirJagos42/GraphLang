/**
 *  @author LuboJ
 *  @description Arduino pow() - Returns base raised to power of exponent.
 *  C++: pow(base, exponent)
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {double} base - input port
 *  @param {double} exponent - input port
 *  @returns {double} result - output port
 */
HwArduino.Math.pow = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Math.pow",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // base
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("base");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "double";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Base (float).";
        // exponent
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("exponent");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "double";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Exponent (float).";
        // result
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 33.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("result");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "double";
        port.userData.docString = "Result of function.";

        this.persistPorts=false;
    },

    createShapeElement : function()
    {
        var shape = this._super();
        this.originalWidth = 100;
        this.originalHeight= 60;
        return shape;
    },

    createSet: function(){
        this.canvas.paper.setStart();
        // BoundingBox
        shape = this.canvas.paper.path("M0,0 L100,0 L100,60 L0,60");
        shape.attr({"stroke":"none","stroke-width":0,"fill":"none"});
        shape.data("name","BoundingBox");

        // Line
        shape = this.canvas.paper.path('M0,20L20,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,44L20,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,20L100,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Label
        shape = this.canvas.paper.text(0,0,'x');
        shape.attr({"x":46,"y":33,"text-anchor":"middle","text":"x","font-size":20,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'y');
        shape.attr({"x":58,"y":22,"text-anchor":"middle","text":"y","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Math');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Math","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'pow');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"pow","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");

        return this.canvas.paper.setFinish();
    },

   applyAlpha: function()
   {
   },

   layerGet: function(name, attributes)
   {
      if(this.svgNodes===null) return null;

      var result=null;
      this.svgNodes.some(function(shape){
         if(shape.data("name")===name){
            result=shape;
         }
         return result!==null;
      });

      return result;
   },

   layerAttr: function(name, attributes)
   {
     if(this.svgNodes===null) return;

     this.svgNodes.forEach(function(shape){
             if(shape.data("name")===name){
                  shape.attr(attributes);
             }
     });
   },

   layerShow: function(name, flag, duration)
   {
      if(this.svgNodes===null) return;

      if(duration){
        this.svgNodes.forEach(function(node){
            if(node.data("name")===name){
                if(flag){
                    node.attr({ opacity : 0 }).show().animate({ opacity : 1 }, duration);
                }
                else{
                    node.animate({ opacity : 0 }, duration, function () { this.hide() });
                }
            }
        });
      }
      else{
          this.svgNodes.forEach(function(node){
              if(node.data("name")===name){
                   if(flag){node.show();}
                   else{node.hide();}
               }
           });
      }
   },

    getParameterSettings: function()
    {
        return [];
    },

    /**
     * @method
     */
    addPort: function(port, locator)
    {
        this._super(port, locator);
        return port;
    },

    /**
     * @method
     * Return an objects with all important attributes for XML or JSON serialization
     *
     * @returns {Object}
     */
    getPersistentAttributes : function()
    {
        var memento = this._super();

        // add all decorations to the memento
        //
        memento.labels = [];
        this.children.each(function(i,e){
            var labelJSON = e.figure.getPersistentAttributes();
            labelJSON.locator=e.locator.NAME;
            memento.labels.push(labelJSON);
        });

        return memento;
    },

    /**
     * @method
     * Read all attributes from the serialized properties and transfer them into the shape.
     *
     * @param {Object} memento
     * @returns
     */
    setPersistentAttributes : function(memento)
    {
        var symbolWidth = this.getWidth(), symbolHeight = this.getHeight();  //size from init(), older schematics stored different sizes which would stretch current shape
        this._super(memento);
        this.setDimension(symbolWidth, symbolHeight);

        // remove all decorations created in the constructor of this element
        //
        this.resetChildren();

        // and add all children of the JSON document.
        //
        $.each(memento.labels, $.proxy(function(i,json){
            // create the figure stored in the JSON
            var figure =  eval("new "+json.type+"()");

            // apply all attributes
            figure.attr(json);

            // instantiate the locator
            var locator =  eval("new "+json.locator+"()");

            // add the new figure as child to this figure
            this.add(figure, locator);
        },this));
    },

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AexdC5RNZfv/HbmFmFyaUcoMGUq5l0tSyKVcii/XSiwWC9X6SBEyufSJKMtyC+FL1mL5r0Qun9ySIrkml9z9zbiTTJSGOefbv7fZ59tzZp8zezhnn33OeSzP3u9+7/v3nt88z3vZ75vPI/8EAUHAsQjkg/wTBAQBxyIgBHVs00jFBAFACCq/AkHAwQgIQcPXOFKyIJArAkLQXCGSCIJA+BAQgoYPeylZEMgVgagmaM2aNSES/Rjk+iuP4AhRTdAIbhepemgRiJjcY4Kgu3btgkj0YRAxLLuNisYEQW8DH0kqCIQVASFoWOGXwgWBwAgIQQPjI6GCQFgRiEKChhVPKVwQCCoCQtCgwimZCQLBRUAIGlw8JTdBIKgICEGDCqdkJggEFwEhaHDxjPHc5PWDjYAQNNiI5iG/Xr164c4771SyfPlyvylv3ryJLl26qHjJyck4e/as37iBAk6dOoWJEyfi6tWr3misw+3k6c1IHCFBQAgaEljznumyZcvg8XhME6ampmLLli2mYVY9ScoePXpg9erVVpNIPAcgIAQNcyPkz58fcXFx+PHHH3HhwgXT2mzduhXnz59HgQIFTMPFM3oREIKGuW0LFiyIzp0749ChQ9i7d2+O2tC8XblyJerVq4dq1arlCBeP6EbAOkGjG4ewvl2dOnWUFl2xYkWOeqSlpeH7779HmzZtUKRIkRzh6enpGDZsGCpUqKD6qOzTli5dGv369cO5c+dUfH4oUL58eWzatElJmTJlwL6nCsy6sJyXX34ZRYsWVfnUrl0b33zzjV+zOyuZ3EKMgBA0xABbyZ7kqlu3Ln744Qf89ttv2ZJs27YNf/31F5588sls/nygSdy8eXNMmjQJLVu2xGeffYbp06eD5Jo7d64i6Z9//onExETMmDEDHAyizJkzB3369GEWSjh41KJFCxw5cgRTp05FSkoKSNhWrVph/fr1Ko5cwoOAEDQ8uGcrtXDhwiAZ9uzZg/3793vDaN5+9dVXqFWrFqgBvQFZDvZNSaoJEyZg2rRp6NChA7p37w6OCFPjUmMePnwYd999N5599lnEx8crYdhjjz2WlQvgdruVmc34TD9kyBDMnz8fHLSiee2NKA7bERCC2g65eYH169dHsWLFsmksDgyRhCQXTVfflK1bt8bFixfRt2/fbEEcTKJGzszMBCVboMkDB6peeumlbINQ7O+WK1cOp0+fBv9QmCQTLxsQEILaALKVImjmUqt9/fXXuHLlikqyc+dO/P7772jUqJF69ne5fv069u3bh8WLF2Po0KHKHB4xYoS/6Dn877rrLpQsWTKHPz0uXboE5k+3iP0ICEHtx9y0RGrIp556ShHt2LFjyrzk3CgHkEhes0Q3btzAxx9/jHvuuQeM161bN0yZMkWZtM2aNTNLYupHzc2pHtNA8QwrAkLQsMKfvfAmTZooDw7MnDlzBhs3blR9R5JXBfhc5s2bpzQm+6g0hS9fvgyO6pLY1atX94ktj5GIgBDUQa1WqVIlNQJLYnL0liOwjfyYtzQ7OYBD8nL5HvuMHGzi67DPyHlVukUiGwEhqIPaj6Ympzu2b9+OyZMno0aNGmp+06yKHNghIWnmchmfMc6aNWtA8mZkZIAkN4Zx0Iijs0Y/cQdAIMxBQtAwN4Bv8Q0bNsS1a9ewefNmsE9KDekbh88kKFcgkXCvvvqqmr9cuHAhunbtihdffFGtOqImpdnL+CRzqVKl1Fwrp2Sooekv4mwEhKAOa58qVaqA/UeuGtL7pP6q2LZtW7U4IV++fBg0aBB69uypNCY18Lhx40AScxUR09P9zjvvgGb0e++9By5G4B8Chok4FwEhaBjbZvbs2eA0Bne/16tRokQJfPvttzn8af5yCoZ9y4SEBBXd5XIpbclRX5qyJNySJUvw0EMPoUGDBmqKZvjw4SouL+yn7t69W5GYJjCX9bEOxjwZj8Iy6M8yWTb9ROxHQAhqP+ZSoiBgGYGYJqhllCSiIGBAgEshjx8/bvAJnVMIGjpsJecoReDzzz9Xq7XYpw81UYWgUfojktcKPQL8oIBfGYWSqAEJumjRotC/pZQgCEQ4AqEkakCCvvnmm2jatCmEqBH+C3Jg9aOxSqEgakCCEsSDBw9CiEokRAQBawgEk6i5EpRVKlyhMoSoREJEELCOQDCIaomgFf79H9w7ZDwKJSULUa23j8QUBBQCt0NUSwRFphslWv4DFeeuQtnB44SoCna5CAJ5Q+BWiGqJoO6bbnhuZsKt3Us0a4ekWStQdtBYFEqsZKZR81ZriS0IxBgCeSGqJYJ6NA3qyfSAmpR3j/ZcvFl7JH2yHAkD/yVEjbEfmLyuOQIV5qxGXKvO5oEmvlaIao2gmub0ZGlQ3j2G5+JNX0D5qcsQ/88xKFheNKpJO4hXjCCQP/4B3NNvBBJnrkKJZztZfutARLVGULdm4lKDZt09WXdk3flcvEk7JE75EvFvkKgPek3fxMRE9XUFv9iwWywjFEMR+bH2gAED1ObU/NaU+xjxu1FfCLi/LsMp3HvX96Nw3/jhfHbM7yqLDwXKakTtqxH1k5Uo0fL2iGqNoJr2pOZ0a3cK3RS6KXRTlFurJDRrOJwNFsNl5/rqLpdL7Z/L70MZmbvWc5NqunXhp2urVq3SH9GuXTu1JajXQxymCPD3TyEXvOJxm8a16mmNoJr2pJb0aHej1jQ+p69dgpNvtMf5KSOQcfIIKleurI66O3HiBA4cOAB+OGy3WAUh1uJVrVoV1Dp8b+5767u7Ar8v1f246XXjxo0Z1bHilN+VzoeMtBM4P2M0/r9/G6SvXmwZt1deeUUdzTF27FgkJSWpdNYIqmlOj6Hf+fdfB83s1fyvaMRMHaARc1oKMlL/R8x169ahU6dOqhC5OAsBfhROs1WvFXevN5q5/GBcP4LimWeewYMPPqhHlXsABDJSj2vEHIOTr7dF+te3R0y9mHy6I9Cdfxk82sithxo0656+/kukDeqAizNGasQ86tWYQsxASDonjGZrXFycqpDRzPU1b9u0aaO2TlER5RIQgdQBL+D3tf8XMI4x0ExjGsPptkZQTVO6szRo+oalSBvcERdnjkJGmhCTIEaicDNs7mTPuhvNXKN5y24KNy5jHJFcEbAcwQox9cysEVQb+Lm6cRlODe2MS7NH44YQU8cvYu8cnW3btq23/rqZazRv2fcsU6aMN444bg+BvBBTL8kSQU8P74pLc8bgxqljYsrqyEXBnf3Le++9V70JzVyehKaP3nKUl6eluVwuFS6XW0fgVoipl2aJoEJMHa7ouvP0sieeeEK9FM1cTpjro7cc5eVorwqUyy0hcDvE1AvMlaDsh/BoARn80SGLnju1JE/Vdrn+1pKTJk3yHiDcpUsXcLQ3et7WvjcJBjH12gYkqBBThyl67zxeIjk5Wb0gVxnRwdFdf2fCMFzEHIFgElMvISBBZR5Thyl67zy6kNvaGN/w6aefVmMNRj9x+0cgFMTUSwtIUD2S3KMbgY4dO6JgwYLel2zfvr3MfXrR8O8IJTH1UoWgOhIxfDeuIuKorj4/GsOQBHx19ts3bdoE45K8gAluI1AIehvgRXJSnZQnTpxQBynxqEK+D0d1ObpLtzPEebX44IMPvGtlQ107IWioEXZo/q+//rr65IwHLXEOlNV0uVygduDoLp9Fwo+AEDT8bRCWGpgtgOfCBK4eCkuFpFBTBISgprBEvyePFOS5onxTTqtw72Me7FugQAF6iTgEASGoQxrC7mr06dNHneTNr1fOnDmDMWPGgOeF2l0PKS8wAuElaOC6SaggEPMICEEd8BO4cOECateurQZt+JWJUUaOHAl9hY+xqjdu3EDv3r1N0zz33HO4cuWKMbq4IxQBIagDGo6fdE2ePDnbYgG9WvTfvn27/ui9r169GgsWLPA+6w72Jzk/J+todUQi+y4EdUj7NWjQAMOHD89Rmz/++AM8f9KoEalxU1JS4Ha74ftv1KhRqF69uq+3PEcoAkJQhzScy+VSJqvZNAfnKT/99FPQ1KVwtHX//v05as6lZ927d8/hb+ohnhGBgBDUQc1Es5QakGaqb7U+/PBD7NmzBzR3afb6hnNekxpYpkl8kYnsZyGow9qvTp06GDJkSI5acZe9/v3747XXXgPNXmMEzmeOHj0aDzzwgNFb3FGAgBDUgY3I0VmOxPpWbceOHUqL+vr37NkTrVu39vWW5yhAQAjqwEbkNMv48eORkJCQa+0efvhhvPvuu/J5WK5IOShCHqoiBM0DWHZGrVixItjvdLn+3o7ErGx+w8n+KKdpzMLFL/IREII6uA2ff/559OjRw28NOSjE6Rm/ESQg4hEQgjq4CTki27BhQ781PH/+vN8wCYgOBISgDm5HznW+9dZbfmvI+dAVK1b4DZeAyEdACBrkNgxWdvzKhIM/ly5d8pslVxJxldHJkyf9xpGAyEZACOrQ9ps5cyZWrlyZa+2OHDmCcePGgYvnc40sESIOASGoA5vsp59+Ave98a0az+qk+PrPnTsXS5cu9fWW5yhAQAjqsEbkoniarVw5ZKyay+UCp1TY7+TKIWMY1+eyr3r06FGjt7ijAAEhqIMakUTjovgNGzbkqBXP8+S0S6tWrWC2IP7s2bMYMWJETJu6OUCLAg8hqIMakQvh33///Rw1KlWqFIYNGwZOu1AGDx4MLo73jfjFF19g3rx5vt7yHMEICEEd0ni6aeu7EJ7Vo/nKJX10U7gonovjfU1dhlGLsg9Lt0jkIxCQoIsWLYr8N4yAN6Bpy5PF+N2nb3W5kXT37t19veHP1GXflX1YEj5HIvGIOAQCEpRbMfJgHSFqaNt1/fr14OJ431K41pZ7EvE7Ud+wQKYu+7Dsy5L4vunkObIQCEhQvsrBgwfhAKKyKlEr/CN47do1cHGCUagFqUH9vThN3Z9//jlHOuYxcOBAuFz+F9r7y1P8nYVArgRldQtXqAwhKpEQEQTsRcASQSv8+z+4d8h4FEpKFqLa2z5SWowjYImgyHSjRMt/oOLcVSg7eJwQNcZ/NPL69iFgiaDum254bmbCrd1LNGuHpFkrUHbQWBRKrCQa1b62CldJUm4YEbBEUI+mQT2ZHlCT8u7Rnos3a4+kT5YjYeC/hKhhbEApOroRsEZQTXN6sjQo7x7Dc/GmL6D81GWI/+cYFCwvGjW6fy7ydnYjYI2gbs3EpQbNunuy7si687l4k3ZInPIl4t8gUR/0mr6JiYngIbE1a9aE3WI3mFKeIBBsBKwRVNOe1Jxu7U6hm0I3hW6KcmukhWYNB7uikp8gEIMIwBpBNe1JLenR7kataXxOX7sEJ99oj/NTRiDj5BFUrlwZEydOxIkTJ3DgwAHs2rXLdonFBpV3ji4ErBFU05weQ7+T2lJ/vqIRM3WARsxpKchI/R8x161bh06dOkUXWvI2goDNCOSzUh41pUcbufVQg2bd09d/ibRBHXBx9eh4DQAABnpJREFUxkiNmEe9GlOIaQVRiSMIWEPAGkE1DerO0qDpG5YibXBHXJw5ChlpQkxrMEssQeDWELBGUG3g5+rGZTg1tDMuzR6NG0LMW0M7Wyp5EARyR8ASQU8P74pLc8bgxqljYsrmjqnEEASChoAlggoxg4a3ZCQI5AmBXAmqT5fI4E+ecJXIgkBQEAhIUM5jCjGDgnO2THhcA48YpPTq1QunTp1Cv379ULx4cdCvbNmyapOw9PT0bOmMD/zAe/r06ahdu7ZKo6djPszPGHfhwoXeOPwAnNui6OHXr18HdwxkegrPJWXeejjjMg3DKIsXL9aDIvgeOVUPSFCZxwx9Qx46dAgtW7YEN5/Wd4cnKT766CM0btwYZsc67NmzBzVq1AB3TeD5LXotmY75cGnlggULoG95UrduXcTHx6tov/zyC44fP67cvJw5c0YtIKGbwvyMhzIxLtMwjHnUqVOHThGbEAhIUJvqENPFbNu2DTy+wQwEkmXAgAFqSxM9nNqxW7duSEtL071y3En03r17g5qagdTIXAdNN3cN3LFjB51K+Afi3Llzys0L3fv27aNTCeMyDR/q16+P+++/n04RmxAQgtoEdKBikpKSsHXrVpAIXBbZunVrb/S1a9eCGlP3oIbk9jN85rabo0aNwsWLF3H16lUsX74c5cqVYxB4sBI3IuO+RoULF1a7AKoA7cJuy82bNzUXsHnzZnU3XvhHg8+Mw7h0U7h3Uv78+ekUsQkBIahNQPsrhjv3zZo1C9WqVVObfCUmJmLq1KlqOotpMjIy8N1339EJmrCrVq1Sbl7efvttDBo0CEWLFsUdd9wBEogbVzNPhnMjbGpAutlXLVKkCJ3YuXMnaMaS1Fu2bFF+xgv9GMY4jMuwuLg4UIPSLWIfAtFHUPuwC0pJFStWRJUqVbLlVaZMGdSoUcPrR63KB/ZHDx8+TCeoyZo1a6ZIrTyyLlWrVsUjjzyintgH3bt3r3JXqlRJDSjxITU1FexX0kzWwxs1agQKw+nHMMZhXPo9+uijKF++PJ0iNiIgBLURbLOiSpcujUKFCmULcrlcioDZPLWHzMxMUDQnqCU5qkq3UUhcalTdj/1RuosVK+YlIIm7ceNG9c3u5cuXGYzmzZsr4QP92C9mHMalX4sWLcA86BaxDwEhqH1Ym5ZETcW+pzGQpGD/z+hHNwmpk5mmL/e/pb9RmM44TcINrvXwJk2aeIlPM5Z9VoaR1DRfKXTTj8cZMg7d/GPQsGFDOkVsRkAIajPgvsXxe9ndu3dn875w4QKMfuyfMgJN34SEBDpBIq5Zs8Y7laI8tQtHYGmiak5l/urmLp95voueF/u1+okBHJnlYUxclEJTmHEZxjh0Mw+G0S1iLwJCUHvxzlEatWX//v3B0VKar7/++is4+KOP1FJ7cR6TCXnKGfuddFM4SjthwgRQYzIt8+A5LtSuDOecJQeH6KbEaQM99erVo1MRWzd/q1evjpIlSyrRCcww1o2RmYZp6Q4oEhh0BISgQYc07xnSzOXUCvt49913H6i99FzoX6tWLf0RJDO1HT04lcLTzNiPZVrGZV4M4xRMSkoKfM914aFLLlf2IyE4+kvT1uVywdeUdblc2aZomLeIfQgIQe3D2rQkTn1Q05kF0iQdO3asOhdUD+d5LFwlpM936v7GO/ud8+fPB/ucRn+6aa4mJyfTqYTlG7Us3fRTgdqFcZlGc8r/MCAgBA0D6MYiabaScFzaR03IMJqTXMbHU8pISPoZhWYo+6hMQxLrYeyj9unTR+0B1b59e9UH1cP0O+M8/vjj+qOaOjGWwUUTxmkfxmUabwJx2IqAENRWuM0LYz+zb9++4JwjR2a5PpYnbXPxvHkKqMUJTMOFCExD4TwpzxmlmewvncvlwsyZM9XyQabhQgT+kdDjx2n9VJ5TyjAK47pc2U1iPa7cQ4+AZYKGvipSgiAgCPgiIAT1RUSeBQEHISAEdVBjSFUEAV8EhKC+iMizIOAgBISgYWgMzkVyAIbC7zH11UH+qiL+sYuAEDR2217ePAIQEIJGQCNJFWMXASFo7La9vHkEIBATBOV+PCL2n88aaszt4Fe4y4gJgoYbZClfELhVBKKaoOE4k1TKlHNgb5WMZumimqBmLyx+gkAkISAEjaTWkrrGHAKxTNCYa2x54chDQAgaeW0mNY4hBISgMdTY8qqRh4AQNPLaTGocQwj8FwAA//+n0kDNAAAABklEQVQDAPnlv2G7zcOxAAAAAElFTkSuQmCC",

    jsonDocument: [],

    docString: "<b>pow(base, exponent)</b> - HwArduino.Math.pow<br/>Returns base raised to power of exponent.<ul><li><i>base</i> - Base (float).</li><li><i>exponent</i> - Exponent (float).</li><li><i>result</i> - Result of function.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["base", "exponent"],
    arduinoOptionalInputs: [],
    arduinoOutput: "result",
    arduinoErrorPorts: [],
    arduinoCppTemplates: [{"code": "pow({base}, {exponent})", "requires": []}],
    arduinoPythonTemplates: [{"code": "math.pow({base}, {exponent})", "requires": []}],

    /**
     * @description Python imports needed by translateToPythonCode().
     * @returns {Array<string>}
     */
    translateToPythonCodeImport: function(){
        return ["import math"];
    },

    /**
     * @description C++ translation, generated by HwArduino.CommonParent.arduinoTranslate() from arduinoCppTemplates.
     * @returns {string} C++ code
     */
    translateToCppCode: function(){
        return this.arduinoTranslate("cpp");
    },

    /**
     * @description Python translation, generated by HwArduino.CommonParent.arduinoTranslate() from arduinoPythonTemplates.
     * @returns {string} python code (not indented)
     */
    translateToPythonCode: function(funcParams){
        return this.arduinoTranslate("python");
    },

});
