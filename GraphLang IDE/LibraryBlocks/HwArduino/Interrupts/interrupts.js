/**
 *  @author LuboJ
 *  @description Arduino interrupts() - Re-enables interrupts after they were disabled by noInterrupts().
 *  C++: interrupts()
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 */
HwArduino.Interrupts.interrupts = HwArduino.CommonParent.extend({

    NAME: "HwArduino.Interrupts.interrupts",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // errorIn
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F3D957");
        port.setName("errorIn");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Error/order input, connect errorOut of node which must run before this one.";
        // errorOut
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 53.333333));
        port.setConnectionDirection(1);
        port.setBackgroundColor("#F3D957");
        port.setName("errorOut");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.docString = "Error/order output, connect to errorIn of node which must run after this one.";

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

        // Rectangle
        shape = this.canvas.paper.path('M42,15L32,31L40,31L36,43L52,25L44,25L48,15Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#F3EC24","opacity":1});
        shape.data("name","Rectangle");
        // Line
        shape = this.canvas.paper.path('M56,30L61,35L70,22');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#2E8B57","stroke-width":3,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'Interrupt');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Interrupt","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'interrupts');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"interrupts","font-size":11,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AexdB3xUVfo9QxIIRQSULlWKYgEUERFk6b1JW6SstFWKFFEXLGxEWMoCi6J0AQUrCKFLR4oUQZqAlD8gCoIgvRggyX/OTe7kZZjypmUymS+/3Hf7d+8795132/fuZEqUP0FAEEi3CGSC/AkCgkC6RUAImm6bRiomCABCUHkKBIF0jIAQNHiNIyULAm4REIK6hUgSCALBQ0AIGjzspWRBwC0CGZqgFStWhJiMj4HbpzyEE2RogoZwu0jVA4tAyEgPC4Lu2rULYjIeBiHDMh8qGhYE9QEfySoIBBUBIWhQ4ZfCBQHXCAhBXeMjsYJAUBHIgAQNKp5SuCDgVwSEoH6FU4QJAv5FQAjqXzxFmiDgVwSEoH6FU4QJAv5FQAjqXzzDXJrcvr8REIL6iOjSpUuRNWtWdO/e3WtJp06dwtixY3Ht2jWvZaSnjDdv3sSUKVPw008/padqhWRdhKBBbjaSskuXLlixYkWQa+K/4idOnIg333wTt2/f9p/QMJUkBA3ThpfbDg0EhKCh0U5SyzBFwDxBwxQgb26b89L77rsPW7Zswf/+9z8ULFhQzVNp0885GuVSgb9YsWLYuHGjMnnz5k01l71y5QreeustW/6cOXOiV69eOHv2LLPbDOe/9erVw7x581CkSBFV1ssvv4xz586B4d26dcPUqVORJ08eZM+eHSNHjsQPP/wA1pFzX5ugZAfDGMf6MYg2/cz3/vvv2+pTsmRJTJo0yTaU5XCd5b399tu4ceMGqlatijJlyuDMmTMUI8YLBISgXoBmJsutW7cUmfgA84GlTTJybjZkyBAkJiaiePHimDx5snqI+SDPmDEDL730khJ/8uRJ1KxZE+PGjUOjRo3w6aefokePHpgzZw7q1KkDxquEyZft27fjlVdeQdeuXTFmzBhFTC5eMTo2NhbDhg1DTEwM/v3vf6NGjRqIjIxklEeG5GT+F154ATNnzkShQoXw6quvYuDAgbhz5w6io6PBe23Xrp2SzzInTJiAe++916NyJHEKAkLQFCz86uIDS7N69Wr07t0bL774IhYtWoSyZctizZo1uHDhAnLnzo2GDRsif/78yjRt2hRPPfUUSF4+2AcPHsTs2bPx8ccfo02bNmqll3lPnz6tiED5utJxcXEg8d99911V3vPPP6+jwB57+vTp6Nu3L9544w0888wztjhPHOzRZ82aperx97//HevWrQPL+eSTT7Bz505Fyueeew6PPfYYMmfOjFq1aqF+/fqqR/ekHEmbgoAQNAULv7v48BYtWtQml0PYChUqqO0UVyucv//+uyJztWrV0KBBA1t+OnhCBIeRGzZswK+//sogZdhbVq5cWbntLxxaP/LII/bBHvubNWuGJk2a2PJFRUWpl0FCQgK+/vprW7g4/IeAENR/WN4lifNBY6DFYlG9DOdqly5dMkalcnOOef78efDBX7VqFRYsWIAFyWbx4sWqR/zzzz9BIuuMnJ9yjqn9RrtAgQJq7mkM88ZdqVIlVX9jXs5D+QJgb3/9+nVjlLj9gIAQ1A8gOhPBB9dRHIejHHY6imMYh7BcZNm8eTM437M33DPl8PbixYtMrgyHlOxFlcfuwoUhb+acdmJQqlQp+yCbn/Xh0NwWIA6/ICAE9QuM/hXCHo9k44otiezMNG7c2L8FJ0vjXDPZmco6evRoKj898fHxoPHXS4AyxaQgIARNwSLduDhU5ZB13759ar5qrBh7qg4dOoBzWQ4rjXHeuO3JSPmHDx92KOrQoUNqAcsY+csvv+CPP/7A448/rlZxjXHi9h0BIajvGPpFAnshPUTk3JWru5s2bcKyZctSkWLt2rWItW6bcPGpuHWbxtvCc+XKhXvuuUcdpsYeWsvZvXs31q9fr72pbM5/uVqrA5mPq80cXrdo0UIHK5v3wjm08oTyJch1F4IGuQG4d0glgK1bt4I6rFQg4Hxx8ODBePDBB/GPf/xDKS/MnTtX7Te2bt0a7F25pcJhsLfV1y8BLkK1bNkSX375pVKK4FZPiRIlHIq9fPkyOKymwsKsWbPUPi1fFlSmYI+uMxUuXFgtZHE/lvNlElnHie0ZAkJQz/Dye2pNxtKlS9sUCbgayh6Si0RUBGAv2rlzZ6XUULt2bXCLhSuqvlSG5ZJAVDKgkkOXLl3wxRdfgD0ilSkcyeZLgXFUWOjZs6ciIfMMGDAAFovFloW9P5UVSN5OnTrhyJEjtjhxeIaAENQzvO5KzR6FPQQVAXSkDqOtw7TNdNwi4X6mDuP8jUNLyiEZueDCOPaUw4cPV9spjCNxud1CMjNeG8rkvJGLSzqMdo4cObBy5Upl6GaY0bAcavtQaYLyjx07BvbQ3Ou0ryPzcd+zX79+tvrs2bMHHNpaLCnkZDpqDrGHpUw9P2W4GM8REIJ6jpnkEATSDIGwJmiaoSwFCQJeIiAE9RI4ySYIpAUCQtC0QNlkGVxN5dzUU8MVYJNFeJWM9eGclAtKXgmQTF4jIAT1Gjr/ZuQXKydOnPBYKLc0qlSp4nE+yRAaCAhB00E78dCwqVOnqJpM+uAmNq6+5tbUr3tHpW/VqpWyQ+0i9TWHgBDUHE4BTRUTE4Nbt26jWePbeLRcvNuyrl+3YO36SERERKjvMd1mkAQhi4AQNMhNt3z5cuzYsQP35kxEzx63TNVm6beR4IF5VFrgnqOpTJIoJBEQggax2a5evYpRo0apGvTvE4ccORKV291lwaIolUSGtwqGDH0RggaxecePHw/qt1YsH486tZLmlO6qs3tvBH47lQlUBXR2goI7GRIfOggEgqChc/dBrOnevXsxf/58RFk7w8Gvx5muycIl1gzW1NJ7WkEIg38haBAamZ+W8XQ8Ft2l8y0ULJBAp1tz+YoF676LVItDzZs3d5teEoQ+AkLQILQhj6w8ceIEihZJwAttzS0MsZrLrItD8dZF3rp160IWh4hIxjdC0DRuY+55Tps2VZXKoa11p0S5zVy+ic2skvEITuWQS4ZHQAiaxk3s6Z6nrt6PuyJw9g+LWhx64okndLC9na79P/9xAlfj5OQ/TxpJCOoJWj6m5beenu556iJjkxeH2rZtq4NCxo67cwvtZ7+Jdp8OQrUJ3TBizYyQqXuwKyoETaMW4J7n6NGjVWme7HkyAxeHNmyKRObMUQjFxaGhK6fhwNljvBVlvty1EjErpii3XFwjIAR1jY/fYvmjSZ7ueerCFy+LQtLiUD04OhlBp0uP9tojP2DJgY13VW3BvnW4/Ne1u8IlIDUCQtDUeATExz1PHlUSFQUMft38nicrk5gIxCZrDvE4EoaFijl//RKGfDvZaXWjI5MWvZwmCK2IgNRWCBoQWFOEervnqSX8sDNlcahChQo6OCTsd5ZPcroo9MITDZBFCOq2HYWgbiHyLYG3e5661EXJi0Pt27fXQSFhf717Fb4/scdhXe/Pngt9qrVzGCeBqREQgqbGw68+X/Y8WZELFyzYuDlpcYgn7TEsFMyvl85izPpPnVZ1VJO+yJ45q9N4iUhBQAiagoXfXd7ueeqKLF4ehQTrHLRhw0YhsziUYJ00v7H4fcTdua1vI5Xd8clGqFSkXKow8ThHQAjqHBtDjOfOpUuXqu888+Q2/52nfSl6eLtw4ULwXCBvTbdu3exFB8w/fduCVFsqxoJK5CmE/s+9YAwStxsEhKBuAPImmnueY8eOVVn79oqz9n6Jyu3JZev2CPxxLvWB0J7k12n5+508CV77A2kfPncSk7//xmEREZkiMLppf0RFRDqMl0DHCAhBHePiU+i4cePA3+6sWD4etWua+87TvsAqlePdnkvk6Oyidd9eQ6Un4pU4/ubLpEmTrC+IHMofyAuHtG8sHo/4hKSy7cvqWbU1yuQtah8ckv5Bgwbh+PHjaVJ3IaifYeaeZ2xsrMffefqrGsNGRmPHjxHqF7VJznz58vlLtEs572/4HMcvnHaYplz+kuj2dAuHcaEYOGfOHFSvXh38gatAE1UI6scnxNc9T1+rMmV6ZqxZH6l+pv6DDz6A/W+4+CrfWf4dvx7AZz8udxidJTLKOrTth0x2v9/iMLHDwPQbOHv27IAT1SVBv/rqq/SLTjqs2YwZM+DNd57+uJVFS6Mw58vM6lfG+INIafXFy/VbN/GvJR84vYXXa3ZGkVz5ncZnhIhAEtUlQXmSeO3atSFEdf8Ycc9z+vRpKiHV+Tz5zlNl8uGyYVMkxo7PoiT07dsX9evXV+60uAxf9TGo0ueorKrFy6NN+bqOojJkWCCI6pKgRPHQoUPqh2OFqETDufF1z9O5ZNcx+w9GYOiIaLVfynOKXnzxRdcZDLEnL50BjSHII+eqw9uw9OAmh3lyRmfHew17OozL6IH+JKpbghLMsmVzQohKJBybJUuWqD1PT862dSzJs1Ce7vf6m9GIiwNq1aoF/riuGQmJSMTw1R+j6fT+ytDNMDN5dZqLN65g6MqkkyF0mNEe2qAnqNJnDAs3tz+Iaoqgq5bXwZhRT6JsGT8TNQO0GPc8x4wZo+7E0+88VSYvLxcuWjDgjay4etWCxx57DCNHjkSmTJlMSZuw8StQV1YnppuK7Z6Q9M1lH+HKX9e1iFR243LVUbNUpVRh4ezxhajmWjQhEW1bFcWqZbUxZmRFIarhaeOep7ffeRrEeOT8668kcp45a0GRIkXw4YcfWrd1okzJ4JEjM7YtvCvt4v0bYJakJPT3LhTh36rT9S75EgB4Q1RTBE2Ij0eSSUDrlkWwYvHfMPo/FVCmdM6wHvoGY8/zzh1g8JBoHDueCVREmDJlCnLmzGn6+b9tbUtnPaUZkooivGmonSb0hKimCKpWIKy9KBISAGUnoq2VqCsX1cDo4STqPWFJVH22LX8npW3HbKheJ4dXhgs9TlvTLmLk2GiliJAtWzZMnDgRBQsWtEvh2psnW040e6SG00QkacyKqU7jBy2d4FQRvlOYK8KvW14LHdoVc4qdfYQZopoiaGJ8ApSxElTZBn+b5oWxYsFzGP3e4yhTKnyIOm3aNHDP0x50T/358yXikYcdq8fZy5r6cWasWJWky0pd3zJlytgnMeUf2vBlNHioqtO0sfvW4e3lE61LSal1iKdunY+ffj/qMB8V4fuFuSJ88aJZMeydR7F26d/Qoa15tUZXRDVFUCRaGyq551Q9qAN/m+YPWIlaHaOHpiZq8eLF8fDDD/v0NYa3X3E4fJL8FNijRw/s2rXLa9OlSxdVk5o1rGNW5XJ9oSLC7C8yq0RcEKpSpYpye3OxwIKRTV5BAxckZU9qnJOmZ0V4b58Pb/M5xTyZIyWKZsOwt61EXVIDHdr4RtRMTgszRCRYe0yzJtHay8L67jVkF6cDBPizgwyu+Zx7ghoVEfr06eMXRQSSdFSTvqZIGnfnFlwpwveq2ibDKMKzTbw19hwhFxLZmXkr0JrPFEGd9ZoqPPmtMS/2NzRstQn/ivkJh49eQ9myZcFhGIeBvWdjWAAADF9JREFUBw8e9Lqn8aWXst5fuvwnHmfOnAGHt+XcDG85PzUqIvj7206StPmjruekLWYOhDNF+McLlkb3Ki2CirMvz4g3eZ3ebDIXTpy4jneG70ftZhvx+bxfnSa3j+jUqRM2btyIESNGoESJEiraFEHt551G/9yFVmK22Yx/vWsl5v+lEHPNmjVo166dKkQuqRFYtWqVCqj1N9e9p1ERoVq1aqYVEZRwDy7vNnjZZU96+vI5h9KyREbhP437OIwLx8Djx6/hbRKzhRti2oHjiJg6iSmCGntKcAhrfVPMW3gKjdptwaCh+3FYiKnxNGXbhrc1bjtNb6+IQGUIs4oIToU6ibCYmJM6yvp6GCjCO7pvZ2F1Wm3GF/N/cxZ9V7grYurEpgiaYN07SzIJmLvoFBq234JBww7g8DHpMTWQZm3j8PbhsgkOszlSRMiSJUkZ3mEGPwSSpO6Gu8Zini1RHm3CSBHeeO++us0QU5dhiqCw9pjfLP4djTtuw+DhP+PIseu2OaYMZTWU5uyU4e1thxmMigi5cuWCp4oIDoV6EEgdWldzUoqiIjzT0S3GPAKeEFNLNUXQxp1+wOARQkwNmi+2Ht46m3/qExGyZs3qlSKCL3XTed3NSUnOcFeE11iZsb0hppZriqBHjkuPqQFzZ7uKNw5vHypz9/BWn4jAuSZ/y4X7x67kBSrO1XC3iSjCm4bdF2LqQtwSVG+XyFBWQ+a9rYe3tWvePbylIgJPRKD0mJgYPP3003QG1bCnfM26EBQdlQXZoqLBRaHhjXoHtU6hULg/iKnvM5N2OLK5jynEdISMd2G24a2d9tCWbRG2ExF69uyJpk2beldAAHJRv3blSx9h1csT0fHJRgEoIeOI9CcxNSouCSr7mBom323j8LasYXhLRYR3hmblOpwi5j//+U/fC/OzhHujcyBHlmx+lppxxAWCmBodlwTVicT2HQE9vK1TK2V4a6+IwKGt7yWFr4S0vvNAElPfixBUIxFg2354a1RE4GJQIBURAnxrYSe+Y8eOd6nkBQoEIWigkDXINQ5vy5ROgFERgd9z8rvOQCsiGKojTh8R4NdEWlfWR1FuswtB3ULkewI9vK1rHd46UkSgQoLvpYiEjIiAEDQNWtU2vK15B1oRgT0me06eKZQGVZAiQhSBUCFoiMIL/Pzzz9Cflq1bH6l+moE3wzkn5550ixEEnCEgBHWGjJ/CV65cqSTxIyB9IgLPMuLnYypCLoKACwSEoC7A8UeUHt6eO29R4nhUSosWLZRbLoKAOwSEoO4Q8iFer95qEdQQ6tWrl/aKLQi4RUAI6hYi7xPo1VtKoG5tiCoisPpigoSAEDSAwG/dulVJ5/GY/DqFX6moALkIAiYREIKaBMqbZNxGoTrY5MmTwe87vZEhecIbASFoANufCgivvvoqcufOHcBSRHRGRkAImpFbV+4t1BGAEDTkm1BuICMjIATNyK0r9xbyCAhBQ74J5QYyMgJC0IzcunJvIY+AEDRoTSgFCwLuERCCJmPUvXt3tVfJ/UoelpYc7JN18+ZNTJgwAXv37vVJTqhm3rdvH0aNGhWq1U8X9RaCBqgZdu7ciUqVKoHqffHx8QEqJX2K5Ytp8ODBqFy5Mo4cOZI+KxkitRKCBqChrl27Bj6gx44dC4D09C9y7dq1GD9+fPqvaAjUUAia3EjTp08H3/w0AwcOTA4VK2MiEDp3JQRNbitnc1Adft9992HHjh345ptvUL58edt8tU6dOuBnZclisHTpUuTNm1ed+sawGzduoGrVqio94xhGc+rUKXTu3Bk5c+ZUcffffz/4KRrDGW80xjosXrwYLJNzZeZlT7Vr1y6wfgzr1q0bpk6dijx58ii5zz77LH755RdwXs14GrqN8o3569WrB44AGG8fztMheKJd9uzZlewnn3wS69evR2JiIpOrfMzfunVr5efls88+U2kZTrlMu2nTJtSuXdt276xT0aJF0b9/fzi6f8oJV5MpXG/c0/u+deuWIhAf0MOHD9uyb968GbVq1cKePXtsYe4cHAJyfjp37lzcvp10Tu7169cxc+ZM9ZMPP/74o0MR7N27dOkClskEd+7cQbly5ei0mdjYWAwYMECNBhhI4ubLl49OnwznkiQZX1AJPB7CKu3AgQNo3LgxFi5caPWZ+2fa+vXr4/vvv7fdO3OeO3dO/ZJbgwYNcPLkSQaJsSIgBLWCYOafZNi/fz/ee+89XLhwAUePHsVTTz2lsl66dAnz589Xbj6wfNiqV6+u/NmyZVMPI8nFOPYQVKBnHirTL1q0SPU8tOn/888/VU9y+fJlld94Ye9Dw4ecvRFfFLocnY49Nk9sOHv2LM6fP49JkyapHkzHe2vzXCUecMaVWZZNufx8jmTllODEiRPIkSMHeMTLvHnzbMV06NBBvSwYHhcXh6FDh4J5iB1HHsSF9XzttddUHuLKT/N4nyogzC9CUA8eABKsX79+6oEvXLiw6lF1dg4jzTxUPALl0KFDKlvv3r1Rt25dREREKFv/7AOH0tu2bVNp7C+sA3ts5nnggQdUXYxpMmfOjL59+6rhI4eirKcx3ls35Y4ePRqlSpVS9eVIolWrVkrc6dOnsXr1auV2dWHPSJyYhmTVq9usJ198JCsNCWqxJB0Rw7ThbDIeQQPYmhyWRkVF2Uq45557bG4+pBym2gKcOPRH3IyuWLEiLZvhtgQ9JLoextJvNJz/RkZGGoNSufPnz49ixYqlCvOH58EHH8RDDz1kE8U6NGqU8mNKxvuyJbJzsG6cazOYe8OPPvooeHgaRx9msGO+cDNCUA9anL2WB8nvSsqhIXsRHcHFFC6QaEO/juNQWLuNNnswo9/ezWEoeyT7cF/9JBbP8jXK8fQFVahQoVSjDsrifjGHwZwnczGMw3aGi0lCQAiahEO6u3LOy57UvmLsuezDjH6+RCyWtB8ekrws21gXR24Ov3lWkx4t6DScl3LFl6MKzm8d3btOG062EDQNW5s9G3sRXSQXUzjncmRmzZoFiyUwRONCjK4D7YsXL6qFHLqdmd9++w1cgDLGX7161eYtUKAAoqOjbX5nDovFooa13333HVgut544F+dv1DAPicpDvfVclWHhbISgadj6FkvSw6mL5D6jdrPHbN++vVr04ZB3yZIlOsovtnHuzBeCsYfiopXR76hArtLu3r3bFsX6Llu2zObnnihsPnMOEpoLXiQkF8Y4v2ZOrnCTvHSHuxGCBuAJsFgs0ENR9jrc4Od+JxdCqGSge9GPPvoIK1asAB927o1yK4LV4cNO5Qa6/WW4IGOxJPXILHPLli3gKiqHm9z6cFcOCUxFAm6zMN+cOXOU0gbzcQGJ+5d00+h7p5v3zm0p9rbffvstuO3EFxCPIeV8k3Ipj6vW3GtlHs6j/bX6THmhbISgAWg9DmWNBOvatava9uDpfsWLF8e4cePAHo09BfcsudjSvHlzNYTMlSsXqB1ETSB/Vo1zPvZWlMlyqcnDfctmzZoprSMSh3HODIewfMlQDvP17NlT7WdyL3TYsGHglo/OW7ZsWeiXEBeBSDa+dPiS4ByU6biKyx6T5VLe888/r+6f8mJiYsBFI6YLdyMEDdATQG2ePn36KCKyCJKWPSjdJCN7jIYNG9riSdiWLVsqLSFu5zCdPw1J8Pnnn8NYJ6okUmliwYIFSlXQVXmlS5cGe3mqEpJETEuycv+TLxn6teFLiHNoo5YTXzwcWo8YMQLstbn/S0x0Hrq5is2hrr08nSYcbSFocqs7U5Z3Fs5sVBrgQ0fD4SlJwHAaPnD//e9/ceXKFbUAQ22ZIUOGMEoZ/rIZ9/90PG0SqGTJkireeDHWgWUa4+jmyic1kBzVg/HaUHfXWCdu+QwfPhw8WJvDTXf5eXzohx9+CL5omJYLPc8884wWn8qmhhN7T6aj2b59O0hyiyVpHk7NKWLCOBq6Z8+eDeKSSlCYe0wTNMxxktsXBIKCgBA0KLBLoYKAOQSEoOZwklSCQFAQEIIGBfbQKNTs3DY07iY0aykEDYF2kyqGLwJC0PBte7nzEEBACBoCjSRVDF8EhKDh2/Zy5yGAQFgQlIsdYioio2GQFvwKdhlhQdBggyzlCwLeIpChCcrPucTsQkbHwNuHPxTyZWiChkIDSB0FAVcICEFdoSNxgkCQEQhnggYZeileEHCPgBDUPUaSQhAIGgJC0KBBLwULAu4REIK6x0hSCAJBQ+D/AQAA//97IA6YAAAABklEQVQDANPyK45Is4npAAAAAElFTkSuQmCC",

    jsonDocument: [],

    docString: "<b>interrupts()</b> - HwArduino.Interrupts.interrupts<br/>Re-enables interrupts after they were disabled by noInterrupts().<i>Tip:</i> Pair with noInterrupts, keep disabled section short.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: [],
    arduinoOptionalInputs: [],
    arduinoOutput: null,
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "interrupts()", "requires": []}],
    arduinoPythonTemplates: null,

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
