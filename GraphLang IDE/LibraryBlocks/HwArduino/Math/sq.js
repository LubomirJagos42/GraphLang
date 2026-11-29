/**
 *  @author LuboJ
 *  @description Arduino sq() - Returns square of number (x * x).
 *  C++: sq(x)
 *  Translation (C++ and python) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {long} x - input port
 *  @returns {long} result - output port
 */
HwArduino.Math.sq = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Math.sq",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // x
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("x");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Number.";
        // result
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 53.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#37B1DE");
        port.setName("result");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "long";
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
        shape = this.canvas.paper.path('M0,32L20,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,32L100,32');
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
        shape = this.canvas.paper.text(0,0,'2');
        shape.attr({"x":58,"y":22,"text-anchor":"middle","text":"2","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Math');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Math","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'sq');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"sq","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AeydC5RV0x/Hf3eaikpNacyUaJoowyKZoYewyoooVPIXokmWFvFfVFZoNBF/QjVLGdU/FcNawiKJ/hPyyPSih6GSUml6mYpM5THV3P/97uZc933P6Nxz9r3zbbXvOWe/72ff7+x99tnnt5Pc/EcCJKAtgSThPxIgAW0JUKDaNg0rRgIiFCh/BSSgMQEK1LnGYckkEJUABRoVESOQgHMEKFDn2LNkEohKIKEF2rFjR6FLfAZRf+VxHCGhBRrH7cKqx5ZA3OReKwS6Zs0aoUs8BnGjshOoaK0Q6AnwYVIScJQABeoofhZOApEJUKCR+TCUBBwlkIACdZQnCycBSwlQoJbiZGYkYC0BCtRansyNBCwlQIFaipOZkYC1BChQa3nW8tz49a0mQIFaTbQG+d11111y8sknK7dgwYKwKY8ePSq33HKLiteuXTvZs2dP2LiRAnbu3CkTJ06UQ4cOeaOhDieSpzcjnsSEAAUaE6w1z3T+/PnidrtDJiwrK5Nly5aFDDPrCVEOGTJEiouLzSZhPA0IUKAON0JycrKkpKTIypUrZe/evSFrs2LFCikvL5e6deuGDKdn4hKgQB1u23r16snAgQPlhx9+kO+++y6oNhjefvjhh9K5c2e54IILgsLpkdgEzAs0sTk4+u1ycnJUL/rBBx8E1WPHjh1SUlIi1113nTRo0CAovKKiQsaMGSOZmZnqHhX3tM2bN5d7771Xfv75ZxUfLwq0bt1alixZolxqaqrg3lMFVn+gnEGDBknDhg1VPtnZ2fLZZ5+FHXZXJ+MhxgQo0BgDNpM9xNWpUydZvny5HDhwwC/JV199JX/99Zdcdtllfv64wJD4qquukoKCAunVq5e8+uqr8tJLLwnENXv2bCXSP/74QzIyMmTatGmCySC4WbNmybBhw5CFcpg8uvrqq2Xz5s3y4osvSn5+vkCwvXv3lsWLF6s4/HCGAAXqDHe/Uk866SSBGEpLS2X9+vXeMAxv33//fbnooosEPaA3oPoE96YQ1fPPPy+FhYVy0003SW5urmBGGD0uesxNmzZJ06ZN5ZprrpG0tDTlEHbxxRdX5yJSVVWlhtmIj/QPP/ywFBUVCSatMLz2RuSJ7QQoUNuRhy6wS5cu0qhRI78eCxNDECHEhaFrYMo+ffrIvn375J577vELwmQSeuRjx44JnF9giAtMVN12221+k1C4323VqpXs2rVL8IciRDJ62UCAArUBspkiMMxFr7Zo0SL57bffVJLVq1fLwYMH5fLLL1fX4T7+/PNPWbdunbz11lvy6KOPquHw2LFjw0UP8j/llFOkWbNmQf7w2L9/vyB/nNPZT4ACtZ95yBLRQ15xxRVKaFu2bFHDSzwbxQQSxBsq0ZEjR2Ty5Mly2mmnCeLdcccdMnXqVDWk7dmzZ6gkIf3Qc+NRT8hAejpKgAJ1FL9/4T169FAemJjZvXu3fP755+reEeJVAQEfc+bMUT0m7lExFP71118Fs7oQdocOHQJi8zIeCVCgGrXa2WefrWZgIUzM3mIG9vIww1sMOzGBA/Fi+R7uGTHZhK+De0Y8V8U5XXwToEA1aj8MNfG44+uvv5YXXnhBLrzwQvV8M1QVMbEDQWKYi2V8vnE++ugjgXgrKysFIvcNw6QRZmd9/XgegYDDQRSoww0QWHy3bt3k8OHDsnTpUsE9KXrIwDi4hkCxAgmCGzx4sHp++cYbb8itt94qAwYMUKuO0JNi2Iv4EPOpp56qnrXikQx6aPjT6U2AAtWsfc455xzB/SNWDRn3pOGqeP3116vFCUlJSTJq1CgZOnSo6jHRA0+YMEEgYqwiQnqcP/LII4Jh9Lhx4wSLEfCHAGF0+hKgQB1sm5kzZwoeY8D6vVGNJk2ayBdffBHkj+EvHsHg3jI9PV1Fd7lcqrfErC+GshDcu+++K1lZWdK1a1f1iCYvL0/FxQfuU9euXatEjCEwlvWhDr55Ih4cyoA/ykTZ8KOznwAFaj9zlkgCpgnUaoGapsSIJOAQAQrUIfAslgTMEKBAzVBiHBJwiAAF6hB4FksCZghQoGYoMY7lBJihOQIUqDlOjEUCjhCgQB3BzkJJwBwBCtQcJ8YiAUcIUKCOYGehJGCOQCwEaq5kxtKCAKzUjx49Wr01g4X5cGeeeaayFIh3S7WoZC2uBAVaixsfi+qxDhivtuEFcQMFrAVOmjRJvSwOi3+GP4/2E6BA7WeuRYlYXP/EE094zXzCkh8MkP3yyy/KSgMqCZtIBQUFyvwKrunsJ0CB2s9cixJhrQ+CTElJkZYtWypD1ni7BUPcO++8U/mhojCmjR4V53T2E6BA7WceyxJN5922bVv1UjiGtj/++KOcfvrp3rR16tQROHjAOj2HuSDhjEtypliWqjMBCBbCRB1hkhO9LM7p7CdAgdrPXOsSYZP3qaeeEtgzQkUxoxvOZi7C6WJLgAKNLd+4yh0TR5gs+vTTT731xsbBsPLg9eCJrQQoUFtx61sYxDlixAiBrV2jlueee64yqSL8Z4ZATOJQoDHBGl+ZwnQnjI75ihP3ndOnTxdsVRhf3yaxakuBJlZ71vjbQJwPPPCAYEtCIzHMc86bN09tJ2H48egMAQrUGe5alAoD1lOmTPETJ4a1sGyP3dG0qGQtrwQFWot/AFjqhxlbA8Gll16qLNLjGanhx6OzBChQU/wTLxImhZ555hn5/fff1Zc766yzVE+alpamrvmhBwEKVI92sL0WP/30kyxbtsxb7ubNm6V9+/aCpX6+DvejhnV6b2Se2EaAArUNtV4Fbdy4UYx9W/Sqmf61wbPirVu32lJRCtQWzPoVcsMNN6gtIDDUjeQCt6bQ75vYX6PXXntN7WKOvW5iLVQK1P72ZYk1IqBv5KKiopgLNaJA586dqy8d1owENCEQS6FGFOjIkSPlyiuvFApVk18Cq6E1gVgINaJAQQOTCRQqSNCRgDkCVgo1qkBRpZMy2wuFChJ0JGCegBVCNSXQzFf+Jy0fflbqt2lnrVDNf1fGJIG4JXAiQjUlUDlWJU163ShtZy+UFqMnUKgW/1Rg8yc7OztokQAWDDz++OMhjXZhkfvdd98dMs21114rePHa4moyuxMk8E+EakqgVUerxH30mFR5jk169pM2//1AWox6WupnnM0e9QQbDcnxShdMX9arVw+Xfg7+WDPr5+m5KC4ultdff91z5v8fr4k9/fTTwpes/bnodFUToZoSqNvTg7qPuQU9KY5uz3Xjnv2lzfQFkj7iPxSqBa3ftWtXycvLC8oJa2XxQNy3R0SPm5+fL1VVVRL4D6Y0O3ToEOjNaxsIZM4qlpTeA02XZEao5gTq6Tnd1T0ojm6f68ZX9pXWL86XtAeelHqt2aOabp2AiC6XSzBk7d69e0CISElJibz88suC18PgCgsLZf369UHxbr/9dsnNzQ3yD+lBT8sJJKedKafdO1YyZiyUJtfcbDr/SEI1J1DPX2o3etDqo7v66PkTLvDHdeMe/SRj6jxJ+zeEepZ36JuRkSFZWVkCC+Z2O9OENImIYSl6QAxTA6v03HPPSWlpqWC4i2FvYDjeRkEPXLdu3cCghL/W5ndVrYu6LTxCvccj1OkfSpNeJyZUcwL19J7oOas8Rzicw+EcDudw6txTSfGMhhP+VxGjL5iTkyNYjB2Y/YEDB2T48OFy3333eV8RM+IkJSXJ+PHjBRb4DD8e7SeA3z8ctOB17uDbkJrUzJxAPb0nekn0lr69pu91xcfvyvZ/95fyqWOlcvvxV5cmTpwo27Ztkw0bNgheWbLb1QSETnEx1MVMbGCdVq1apXrRQP+hQ4dKnz59Ar1rzbUuvytDD5U7tkn5tPHy0/DrpKL4LdPtgFuUJUuWCCb52rRpo9KZE6in53T73Hce/+twfGb3N48wyx70CLMwXyrL/hbmJ598IjffbL57V7XhhyKAxyvPPvuspKenq+tIHzBR8thjj0lycnKkaAyzgUBl2VaPMJ+U7fdfLxWLIggzoC6hhGlESTJOIh3xl8Htmbl1e3pSYya3YvE82THqJtk37XGPMH9UL/uix6QwI5E0HwazI7jvdLlcYRPhsQzuR1NTU8PGYYB9BMoe7CsHP37bdIGRhGlkYk6gnh60qroHrfj0Pdkx+l+yb8YTUrmDwjRAxuKIdzaHDBkSNmtMCuHxTNgIDNCSgBlhGhU3J1DPxM+hz+fLzkcHyv6Z4+UIhWnwi+kRM7LdunULW0Z5eXnYMAboR6AmwjRqb0qgu/Julf2znpQjO7dwKGuQs+GIZ50PPfRQ2JLwPBTbA4aNwAAtCPwTYRoVNyVQCtPAFf1oVQyYIcHkD0yOhMsTK4mwymj79u3hotDfQQInIkyj2lEFCktvnPwxcNl3nDFjhrJRG61EWOObMGGCYPF8tLgMt4eAFcI0ahpRoBSmgcne4zfffCOwWRtYatOmTQUu0H/27Nny3nvvBXrz2mYCVgrTqHpEgfI5poHJviMWxWPYipVDvqW6XC7BIxXcd2LlkG8Y1ufiXhUb7/r689weArEQplHziAI1IvFoDwEIDYvifffnNEru16+f4LFL7969JdSC+D179sjYsWNr9VDXYGXXMZbCNL4DBWqQ0OCIhfC+e6UYVYJ19zFjxggeu8CNHj1asDjeCDeO77zzjsyZM8e45DFGBAYNGiSBS/JiVJRQoLEiW8N8jaEt3v8MTIrhK5b0Gf5YFI/F8YFDXYSjF8U9LM7pYkMA8wPGWtnYlPB3rhTo3ywcO8PQtqCgQL33GVgJ7DiWm5sb6C3hhrq4d8U9LAQflIgecUeAAtWgyRYvXixYHB9YFay1hU0ivCcaGBZpqIt7WNzLQviB6XgdXwTiRaDxRbWGtYVx8MOHDwftlYJeED1ouOww1P3222+D0mGRw4gRI8TlCr/QPlye9NeLAAWqV3uwNiTgR4AC9cPBCxLQiwAFqld7sDYk4EeAAvXDwYsQBOjlIAEK1EH4LJoEohGgQKMRYjgJOEiAAnUQPosmgWgEKNBohBhOAs4R4FpcB9mzaBKISoA9aFREjEACzhGgQJ1jz5JJICoBCjQqIkYgAecIUKCOsWfBJBCdAAUanRFjkIBjBChQx9CzYBKIToACjc6IMUjAMQIUqGPozRUMa30wEpaZmSnYlhCucePGgpe8Fy1aJOGsJlRUVAgMjeGlbqRp2LCh9OzZU+3VCnvH8IPDubmaJFKs+PkuFKjGbbV69WrJyclR9nB3797trSmsyC9dulSZ4Zw8eXKQSLEVRPfu3WXSpEmyd+9elQ7bRHz55ZfSo0ePkLaPVCR+aEeAAtWuSY5X6OjRowJDYtibxeVyCWwMoVc8dOiQvPLKK2JY9IPNopUrVx5P5PmEeGE0DBsveS6D/sOo2MKFC4P86aEnAQpUz3aRffv2yfLly1XtMBSFmUcYCqtTp470799fbrzxRhVWWVkpb775pjrHB3rdBQsW4FQ59KQbjDecFgAAAy1JREFUNmxQdotwjGTjSCXgh1YEKFCtmuPvykCMjRo1Uh6wlYuhaefOnWXmzJmCISz2Y4FxMDjf+8gVK1YIRIuE6enpMmXKFMnIyMClOk6bNk2aN2+urvmhP4HEE6j+zE3VsFmzZmoiyDcyDFLff//9ct5550lqaqpg8giTSL5xSktLvZcQdOvWrb3XOGnRooWcf/75OKWLAwIUqKaN5HK5JC8vTwYMGBCyhug5sZlSu3btwu5shpnb5ORkv/Twa9mypZ8fL/QlQIHq2zYCg9VFRUWyadMm1Vui9wusLiaF8vPzpby8XAVhaKxOPB+YaAp8DHPw4EHZunWrJ5T/44EABRoHrdSqVSsZN26cbNmyRXbu3Clvv/22ZGdne2teVlam/OHh67927VrvYxaEwX3//fcCf5zT6U+AAtW0jbAdRIMGDdTihLZt28q2bdtUTXFvin1ZMPmDcHjWr19fxcN5ly5dJCUlBaeyceNGGT58uEqLnhT3p4MHDxZMOqkIVn8wP8sJUKCWI7Umw0suuUQtKkBuu3btUj2oMYzFlhDz58/3Cg2iNCaD2rdvL3379kUy5fDIJSsrSyDmTp06cXirqMTPBwWqaVvhEUthYaEY2w7OnTtXIEI8E8XjE2yBh6pjn1CsJoI/rjEphIUKRjr4+TrEP+OMM3y9eK4xAQpU48bBOlosz8OKokDBYW0uNvstKSkRxPP9GrjGDmfYQMkY7uKI6+LiYjGei/qm4bmeBChQPdvFWyv0jMOGDZNVq1ap1UB4vAK3bt06geCwcN4b2ecE/hAw1vAiPo64hr9PNJ5qTsC0QDX/HqweCSQkAQo0IZuVXypRCFCgidKS/B4JSYACTchm5ZdKFAIUaBy0pJVVxOMbWGLAxBHcyJEjrcyeeVlMgAK1GCizIwErCVCgVtJkXiRgMQEK1GKgzI4ErCRQKwTasWNHoUs8BlYKIVxeTvvXCoE6DZnlk8A/JZDQAl2zZo3QJT6Df/rjj4d0CS3QeGgA1pEEIhGgQCPRYRgJOEygNgvUYfQsngSiE6BAozNiDBJwjAAF6hh6FkwC0QlQoNEZMQYJOEbg/wAAAP//qZ2lrgAAAAZJREFUAwD5lkxDB4vmIgAAAABJRU5ErkJggg==",

    jsonDocument: [],

    docString: "<b>sq(x)</b> - HwArduino.Math.sq<br/>Returns square of number (x * x).<ul><li><i>x</i> - Number.</li><li><i>result</i> - Result of function.</li></ul><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["x"],
    arduinoOptionalInputs: [],
    arduinoOutput: "result",
    arduinoErrorPorts: [],
    arduinoCppTemplates: [{"code": "sq({x})", "requires": []}],
    arduinoPythonTemplates: [{"code": "({x} * {x})", "requires": []}],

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
