/**
 *  @author LuboJ
 *  @description Arduino pinMode() - Configures pin to behave as INPUT, OUTPUT or INPUT_PULLUP (see HwArduino.IO.Constants.PinMode).
 *  C++: pinMode(pin, mode)
 *  Error ports errorIn/errorOut are used only to define execution order.
 *  Translation (C++ (Arduino only, python gets comment)) is done by templates in HwArduino.CommonParent.arduinoTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} pin - input port
 *  @param {int} mode - input port
 */
HwArduino.IO.Digital.pinMode = HwArduino.CommonParent.extend({

    NAME: "HwArduino.IO.Digital.pinMode",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // pin
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("pin");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Arduino pin number, e.g. 13, LED_BUILTIN, A0 (use ArduinoDigitalPin / ArduinoAnalogPin selector).";
        // mode
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 53.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("mode");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "INPUT, OUTPUT or INPUT_PULLUP (PinMode selector).";
        // errorIn
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 73.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#F3D957");
        port.setName("errorIn");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "errorDatatype";
        port.userData.connectionMandatory = false;
        port.userData.docString = "Error/order input, connect errorOut of node which must run before this one.";
        // errorOut
        port = this.createPort("output", new draw2d.layout.locator.XYRelPortLocator(100, 73.333333));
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
        shape = this.canvas.paper.path('M0,20L20,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,32L20,32');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M0,44L20,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M80,44L100,44');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":1,"opacity":1});
        shape.data("name","Line");
        // Rectangle
        shape = this.canvas.paper.path('M20,0L80,0L80,60L20,60Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Rectangle");

        // Rectangle
        shape = this.canvas.paper.path('M28,18L42,18L42,40L28,40Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");
        // Line
        shape = this.canvas.paper.path('M42,23L48,23');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M42,29L48,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M42,35L48,35');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,'I/O');
        shape.attr({"x":62,"y":33,"text-anchor":"middle","text":"I/O","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'Digital');
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Digital","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,'pinMode');
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"pinMode","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AeydB5RU1f3Hf2MBVFoMShNYeqKIKAaPBVBQI+JRiiga8JBijJLQ4gkWVFCkhRCMgcBfIvyPBXKioCgd5ViwoagIiIC4IguKgCtNBXYm73N37/Pt7OzMm92pO789+3u3l/d97/t+t829x4X0TxFQBDIWgeNE/xQBRSBjEVCCZuyj0YopAiJKUH0LFIEMRkAJmr6HoyUrAjERUILGhEgjKALpQ0AJmj7stWRFICYCVZqg5557rqhUfQxivuVZHKFKEzSLn4tWPbkIZE3uOUHQ999/X1SqHgZZw7JKVDQnCFoJfDSpIpBWBJSgaYVfC1cEoiOgBI2Oj4YqAmlFoAoSNK14auGKQEIRUIImFE7NTBFILAJK0MTiqbkpAglFQAmaUDg1M0UgsQgoQROLZ47nprefaASUoIlGNEJ+LJL46U9/KieddFIZqV27tnTv3l2WLFkiRUVFpVIfPHhQrrzySmnTpo18+eWXpcL8OBYtWmTK+9vf/uZG/+6772TmzJmyfv161y8ei80TM550GrdiCChBK4ZbhVJB0oEDB8pvfvMbVy666CJ56623pE+fPjJ8+HA5evRohfL2m2j69Olyzz33JL0cv/XReNERUIJGxyehoWeeeaZMmTJFpk2b5srSpUtl27ZtcvHFF8tjjz0mEMgWWrNmTVm+fLls3rxZGjRoYL19mz179hQ05p///GffaTRiZiGgBM2A51G/fn3T7ISE//jHPyQ/Pz8DaqVVyAQE/BM0E2pbhevQokUL6dWrl+zcudPtH5bXB/3888+lX79+csopp5g+5uWXXy7vvPOO6a/SZyUdUNFPpN9LHxQ/wkaNGiWHDx8Wmtbevm1BQYHccccd0rBhQ5Mn6Zo2bSrEP3ToENmppAEBJWgaQI9UZCAQkAsuuMAErVmzxpiRLuvWrTPN4WXLlskf/vAHmT17tpxwwglmoAmSRkqDX40aNQzZbrzxRhN/7Nix8uijj0qdOnVk06ZNJs///Oc/MmjQIHn66adl6tSpctpppwnkHj16tIRCIbJRSTECStAUAx6tuFq1aplgtJmxhF2OHTsmkydPNv3Kl156yZCnf//+8sILL8gtt9wiP/zwQ1iKH52QuEuXLnL22WdLtWrVpFu3bvLLX/7SaEvIjoadO3eujB8/Xnr37i233XabrFixQs455xxBE3/99dc/Zqa2lCGgBE0Z1LELog9K07K8mFu3bpWVK1eapiw7Rdh4J554omme1q1b13rFZQ4dOlT27Nlj8vUmPPXUU6Vdu3bChyEYDHqD1J4iBJSgKQLaTzHMdTLqWiZuiQd9z2+++UbOP/9800wt8TYG5Kb/aBwVvKBF3333XZk3b54MGzZMOnbsKE899VQFc9NkiUBACZoIFBOUx4EDB0xODN4YS9gFTRbm5TqrV68u9erVc93xWBgEYiqGPmfnzp3l17/+tTz55JPCtNB5550XT1YaN8EIKEETDGhFs2MQ5uWXXzbJIYaxhF3oR4Z5uU7IC9FcD58WymUQiPnXvn37ykcffST79+83TV4GoBjJ9ZmVRksCAkrQJIBakSw//vhjWbx4sbRt21Y6deoUMYtmzZrJT37yE6EZCiG9kRhYYsGD18+Pfd++fcKAU6NGjWTixInSqlUroU9LWpq827dvx6qSJgSUoGkC3lss5BoyZIjs3btXBg8eLKeffro32LVDHuY8WV3E+l4bwPJANGBhYaH1imqiNe2gz/HHH29Gco8cOWJGh21C4jDtsnbtWgkPs3FywkzzTSpBU/gANm7cKCNGjDAkhIgIfT76nKtXr5Zbb71VmIcsr0o0cekrMk3CAnvsDOgwLUJztLx0Xv/GjRsbIjJdw/QKfVfWATOKyxzpnDlzZI4jV111lYwcOdJMy9A39kt+b1lqrzwCStDKY+g7BzTkE088IY8//rgrNG0hG3OOjzzyiNu8LC9T5iVfffVVszBhxowZZkDn+++/N3OhTZo0ERbksyihvPQ9evQQiPjcc88JC/e3bNkiaO8JEyaYVUy33367cbds2VI2bNhgPiisPGKKp7w81T95CChBk4etmzNzlpCTKZRwQXMtXLhQLrnkEgkEAm4aLOUtlm/durUsWLBAGBQiP+ZGWSpIU7Ru3bruFEykxfKsHEJDkm737t3Svn1781FgLnTXrl1GuzJIRJMZbctCCOKytJA62TwxcaskFwElaHLxTWjuEAqyDxo0yBDJmzkkJZwVQl5/tWc3AjlN0Gx7dKzsoc/K4A0L69GE9EFvvvlm0yy99NJLy6wGyrZ71PqWRkAJWhqPjHYxSMRUCAvY8/Pzhf4iiwr4wTd+zz77rFn8ntE3oZWLCwElaFxwpT8ya3X5Wdgnn3ximrn0D5n/xI+w9NdQa5BIBKISlKZUIgvTvBQBRSA+BKISlHk2pgCUqPGBqrFjI6Ax/CEQlaBkQVNKiQoSKopA6hGISVCqVKNFW1GigoSKIpBaBHwRtMX/L5VGd02S6s3bKFFT+3y0tBxHwBdBpSgoda7qKy1nL5GGIyfmDFFZFJAOyfF3Um/fg4AvggaPBSV0rEiCjlnnit7S/LFF0vDO8VI9r3UkjerJXq2KgCJQGQR8ETTkaNBQUUjQpJghx137ij7SfOaL0mDEOCVqZZ6AplUEoiDgj6CO5gyVaFDMkMddu3svaTZtodQfNlaqNVONGgVrDVIE4kbAH0GDThMXDVpihkpMKTFx1+7WW/L++ZzUHwJRW7lN37y8PPn5z38u2peL+9loAkVA/BHU0Z5ozqBjItgR7Ah2xNgd0orTGlZs04KAFlrFEPBHUEd7oiVDjunVml73/pULZPuQPrL7n/fLke1bzd46LOBmUTc/SmaLjlRLFXtWejs5iIA/gjqaM+Tpd6Itrftbh5hfDHeIOf0BOfLFj8RkIyp+uZ+DmOotKwIJQ+A4PzmhKUPOyG0IDVpi7n/5OdlxZz/ZM2OMQ8xPXY2pxPSDqMZRBPwh4I+gjgYNlmjQ/auelx0jb5A9//egHNmhxPQHc3yx4hlQYwcFtkyJrwSNnQQEkpKlP4I6Az8HX1koBff0l72zHpKjSsykPIyKZMpREFOnTq1IUk2TBQj4IujOUTfL3sfHytGCbdqUzYKHqlWsOgj4IqgSM3MfODvNDxs2LHMrqDWrFAIxCcpRBEyX6OBPpXCOK3E801Gc53LttdfGlb9Gzh4EohJUiWkfpJqKQHoQiEpQncdMz0PRUhUBi0BUgtpIaioCikB6EFCCpgd3LVUR8IWAEtQXTBopfQjkdslRCarbbeb2y6F3n34EohJUt9tM/wPSGuQ2AlEJCjS63SYopFZ0LW5q8c7k0mISlMrrvrigkJlSkbW4ixYtEs5xQTjd+8svvyxzcyyW4DBg4rz44otlwkkzevRoadeunZxyyilufpxT+qc//Un4DXAoFCqTTj3iQ8AXQZO2L258ddXYKUSAltPhw4eFpYStWrVySz569KhMmTJFWrZsKZy09umnn0owGHTDd+3aJbNmzZLzzjtPBgwYIHxA3EC1xI2AL4Kym18u7osbN5ppSACBkrEW95VXXjF3w35SjRs3NnbIed9998m9995bipQmMMJl/vz5cs0110hBQUGEUPXyg4AvgtrfgmLW0X1x/eBaqTg0L/1KMtbiFhYWyrp168w9dOjQQWrVqmXsy5Ytk0cffdTYuZx88skyadIkQ0COQdy/f79Qn44dOxJsZO3atTJu3DiB3MZDL3Eh4IugoZJdFNCkoaKQhBx3bd0XNy6gsyny9u3bZcuWLabKXbp0Mea3335ryGibs3Xr1hUIS3/z1FNPNXFOPPFEufDCC4U+7mWXXWb8uDz55JMCUbGrxIeAP4KW7KaABg0dKxK7H1HQ8dd9ceMDPGNiR6nIxo0b5cCBA6b/ya+ZiLphwwZBq2NHBg8eLOeffz7WMlKnTh3561//KpCYwCNHjsjixYuxqsSJgD+COoMAIUdzOh0PwYy0w5/uixsn8hkcfc2aNaZ2zZs3lwYNGhg7pD127JixM7Lbo0cPYy/vkpeXZ/ZCtuHkeejQIetU0ycC/ghqtGaRBB0TCTkmgh3Bjhi7Q2bdF9cn+hkYDc35wQcfmJq1b9/e1YL79u0zflzq1asnduAIdyRh6qVRo0ZuENMy33//vetWiz8E/BHU0Z6RtCba1GpV3RfXH+CZHosRV+YwqWfXrl0xjGzevNmYFb0cPHhQB4oqAJ4/ghqNGZRiLVlshpz+J27dF7cCqGdwkq1bt5q5S0Zobf+T6sbSmMSJJjVr1hQGkaLFyZmwOG7UH0HRoM7IrdGYJabuixsHylkUddWqVaa2P/vZz4Q+qHE4F1YVOYb537Nnj5laMY5yLmhMRoNtMH3ZGjVqWKeaPhHwR1BHgwZLNKbui+sT2UpES9daXEj10UcfmZqfddZZwmiscTgXRmxPOOEExybCnCfL/6It5WPU9+233zbxufziF78wSwKxq/hHwB9BnYEf3RfXP6ipjMlSukTti/v111+L7Wt26tRJAoGAeysQlg+H9ZgxY4Z4CWj9MZkzHTNmjDC9grtatWpy9dVXY1WJEwFfBNV9ceNENUujQ86vvvrKLHz3kpHbQZsOGTLEJS2rja688kqzSmj37t1EEUZply9fLhdddJHYpjIB7G3F2lzsKvEh4Iugui+uf1BTHTORa3HfeOMNU/08Zw4TMQ7P5brrrhNIar1YvvfQQw9Js2bNDKmpC3G2bdtmo8iZZ54po0aN0gEiF5H4LDEJykiebr8ZH6iVjc2KHb/C2tdE7IvLIgIWE1B35j/t8j3cVhiFhZCsrcVu/cszqRcriJo2bVpeFPWPgUBUgioxY6BXhYJpprJaiFu65JJL3KYsbq9AzOHDh0t+fr5MmDDB/B70uON+fI0aNmwov/vd7wRtPG/ePKlfv743udrjROBHZCMkpO8QwVu9shyBnj17mpFYRmPpdzIFwpQKpMMPgsW6RTTs0KFDBa2L9iUdQvOWX7zQhw0EArGy0fAYCEQlaIy0GqwIZBQCqarMXXfdJZ999llKilOCpgRmLaQqIcDP5zp37ix333130omqBK1Kb47eS0oReOKJJyTZRI1KUN0XN6XPWwvLUgSSSdSoBNV9cbP0jdFqpwWBZBA1KkG5S3Z3ywCiUhUVRSArEEgkUWMSFETatq0tuUhUv4sFEh0PzFWyH4FEENUXQVcsuVwmT+wobdvkJlGz/1XRO0gnApUh6nG+Kh4MyQ19m8qKxd1l8oRzlai+QNNIikBpBCpCVF8EDRYVSbEE5freTWTZC5fKpHEdpE1r1ailH0GVdOlNJRiBeIjqi6DiaNBiCUqxGZIbHKIuX9hVJj0MUWvlZB81wc9Ns8tyBFYt6Sa/urGZ77vwQ1RfBA2ZbU6CUrxxmGN63P2uayzLFnSRSQ+1lzatlKi+n45GrHII5DU9Scbe105eXnSp/OoG/7/giUZU/vYbywAACkxJREFUXwQVTqlytWhIIrn7XXeGQ9TOMunB0kTNy8sTzvdg8XSqpcq9AXpDERHImPeqhCPNm54sY0c5RH2xq/yqX+WI6ougQUdj+hW0rMPgiECqpyJQlREI5whciLZvkw8sxBdBTb8zhhZ95rkd0qPv6zJy9HrZvPWg2B968xMm9llN9Fyhn/z8AKBxsh8BP+9CIuOUi1iJBs3PPyT3PbxBul/7mjz9zBflRg8PGDhwoLz22msyfvx4d0dFXwR1+6COJjVfBcwS+e/zDjH7rZaRYxxifvojMV966SXR35OGPwJ1V2UEPvvsoIyCmL0qT0yLky+CGg1a8nWQYFDEsT/zfIFcfeObcteDG2SzEtPiqWYOI3B539Uyd/4O3whE0pjhiX0RNOiZB/3vwgLpcZNDzLEbZfM21ZjhgKpbEYiFgB9i2jx8ERSN+ewLu6TngLfl7oc3yZZth9w+pjZli6HkcKA2bdqY3e04/YszMotDyrv682f7EfLzyk033ST2pDFvLnv37hW2t/TGxc7eUt54ybCz6TXbcFIekooyk3EfycwzHmLaevgiaM+Ba+Tu8UpMC1q6zbVr1wqbfIXXgx80bNmyJdxb3WlGoCLEtFX2RdAtn6nGtIBlgvnFF1/I+vXry1TlzTffjKhZy0RUj5QgUBli2grGJKidLtGmrIUsssnOeOyQx852CDvnRY5ZOd9AICDMrS1btqxURuzq/vrrrxu/QCBgTL2kB4FEENPWPCpB6UfkGjG5Z/pQCHbmcHv37m0O/sGvRYsWMn36dLNtpQURM1oflP4oaRH6aZwORh58/PDjsNsrrrhCaLqSV3nCkYAXX3yxCX7rrbeE4xeMw7nk5+e7Z6WwT47jFfWfrTL/9a9/SceOHd1+M3va3nHHHVFPLtu/f7/ce++9Qlzqjokb/6gFOoFg2adPH6ldu7YpE5PNrfmw8NFxoqToPznFJJKYtoZRCZrr85irV6+Wbt26ydKlSyXI9JKD2q5du4QdJvr37y8cEuR4xfUPkS677DKThz2ej7x5SSEWp4ZFy5BzTwjftGlTqR3lPvjgA+EgJU4gY2d44pQn69atkw4dOsiIESPEblZNXAg/e/ZsszTzqaeeMpoafyvUlw/ElClThLj4Y+Lu2rWrlNf/hXysN+WEtCVLlghHRpAWc8WKFcLHiR3ycOOfbZIMYloMohLURspVk5eJFzDS/XNI0NixY8u8xJHiev3oP27dutXr5doh6r///W9zCJHrGWZhpJgzUA4fPizvvfeeCYUAHAGBo0mTJnLhhRcKRMUdLgUFBXLLLbfIjh07woNcN0T5/e9/L2h+60mznR3ly6s7+dGKsPG95rvvvivDhg1zP3LeMGt/5JFHZM6cOdaZFWYyiWkBUIJaJMox0Rg0zSDEO++8I+ecc44bc/78+fL555+7br+WM844Q9CUTE1wHqdX43GuZnkfBQ7R5ZxNfnxAWXQ/mG7Zt2+fQAL8qB/5c+Qf7nBBQzLaiz9HNjz44INCk5u6UCfSEsbHYtKkSW4rAa27cuVKgoxcc801Ai4QFxOcTEDYhfqx0zz4EUQ84pOOj4W3lYaWrUirhHxTKQMGDCizJC9Z5StBoyDLwM/MmTMlLy/PnFVy9tlnCxqubt26JtXOnTsFQhmHz0sgEJBp06ZJ9+7d5fjjj5dWrVoJmslnctN/o3lKfEZt0cgQzjYvaUZyfgrh4VJYWCi0Cqz/X/7yF7nzzjtN/5q6UKc5c+aIJTekt1qas0DteZ8tW7aUv//97wIu5IWJBrS44GeF4wzpKuCmzzpx4kQ3HcdHPPzww9KoUSOChWZ7RT54JnEKL5xJw1EZqSiy6hE0gahBhMaNG5fKkZO6OFLPevJSWbsfk5eYPLxxa9Wq5XXGtKNFicTLzwcCoqKpAoGA8NMrwiIJfUhLZJrA9P0CgUCpqGeddZY5EAlPms52OgcNih/CRyAcF44g5ANGuFeYry0sLDReaE0OZoKoVvhA8aEjwoEDB4QPDnaVYgSUoMU4RLzSpKxRo0apsEAgYDSfVPCvZs2aAkkrmNwk4wNhSc3xfgwwEcCIKiPDaEMEP68UFRUJgh9aEpJg9wrEZVTZ+tEftXZrEicQKE1s7iv8w2Pjq1lxBJSgUbDjy850hDcKWsW+5F7/VNhPO+004YMBEVq3bm2KXLBggdi+IX1ZPiqnn356xI8AhKxevbpJR3MVjWYcngua2HvPtrlsTaISTjzsVvADL+uOZDK4xc++KLc8Sdb8caT6ZIOfEjTKU+JlynfmF71RaCZ6pybatWvnDU6qHc2G9qpTp47QFKUwmo+WLBAUAuMfSSA4/WrCSMMUBx8c3FZoMttmbSAQcJu7dmCKeAyWMWqL3Qo4gZd1W5PWgtX2TANFimPjqlkWASVoWUxcH17+3/72t8JIKy8yL+HQoUPdOUAGN2hSuglSZAkEAtKpU6cypdk50jIBJR5oV/qdJU5hlHby5MmC9qNVwKjwoEGDBO1KHPqaLGTAfsEFF7iDR2hKFjSAB7iADzgVFhYStZTQ7Pb2i5l7ZRUU5VHumDFjzKIFtDt9fvqspTLIcYcSNMYL8OGHHxoysIoHLWJHJEnGfCKDI9hTLbz0vNS23Pr16wtzpNZdnjl48GAzckw4Uyn333+/1KtXT+hDMnViNSNTMA888ICgrYnLr2S8UyKrVq0yCxrAhY8FOBEvXNDof/zjH4X8COOj16tXL1Me5TIiij9C3WieY1cpRkAJWoxDxCuT/owyRgpkyR6T74FA6cGSSHET5UfzNhAoLo+pDcTmDTlpwuKGFNaO2yv0X1klZOc7vWHWTn+TOUlWUXn9ICxEtX5ek6Zsjx49vF6unXzGjRvnuiNZbr31VhnkaO9IYbnspwSN8vTz8vLMAAxL+6y2osnGGt158+a52iVKFgkNoklNP5RM0Wze5jVTHGhBwiCyjYc7XOirsjSQJXqMCNtwSH3bbbeZBQismQ0Eij8GNpypFVZQgQeExB8yX3/99fLqq68KixDwC5dAICB0DVhrDIm9daN8DsRlXpW8wtPmulsJGuMN4GViSR+rdRh53LZtm9D/soS1yRl8Ke/XLIxMkhYhDnFtOsxo4bNmzTIL80mLnfgIJJw7d64bxkcDfwSiQiTSIBAKf69wX7fffrtZLkgchAGwqVOnCkT0xvXaSQcerEkmDYvk0baMKlMOfgh2bzrsdBFYfcXKJeIgLITo27dvpaauyLuqim+CVlUA9L4UgUxGQAmayU9H65bzCChBc/4VUAAyGQElaCY/Ha1bziOgBA17BRjcYPACYaCFAZewKCl3aoG5i4ASNHefvd55FiCgBM2Ch6RVzF0ElKC5++z1zrMAgZwgKOtWVc41P+auSjikgl/pLiMnCJpukLV8RaCiCFRpgvLbQ5X3papjUNGXPxvSVWmCZsMD0DoqAtEQUIJGQ0fDFIE0I5DLBE0z9Fq8IhAbASVobIw0hiKQNgSUoGmDXgtWBGIjoASNjZHGUATShsD/AAAA///RAKoNAAAABklEQVQDAPuC/50YLietAAAAAElFTkSuQmCC",

    jsonDocument: [],

    docString: "<b>pinMode(pin, mode)</b> - HwArduino.IO.Digital.pinMode<br/>Configures pin to behave as INPUT, OUTPUT or INPUT_PULLUP (see HwArduino.IO.Constants.PinMode).<ul><li><i>pin</i> - Arduino pin number, e.g. 13, LED_BUILTIN, A0 (use ArduinoDigitalPin / ArduinoAnalogPin selector).</li><li><i>mode</i> - INPUT, OUTPUT or INPUT_PULLUP (PinMode selector).</li></ul><i>Tip:</i> Call once before loop for every pin used by digitalWrite/digitalRead; INPUT_PULLUP reads HIGH when button is open.<br/><i>Examples:</i> HwArduino.Examples.*, see Documentation/arduino_wiki.",

    /*****************************************************************************************************
     *  Translation templates, used by HwArduino.CommonParent.arduinoTranslate()
     *****************************************************************************************************/
    arduinoInputs: ["pin", "mode"],
    arduinoOptionalInputs: [],
    arduinoOutput: null,
    arduinoErrorPorts: ["errorIn", "errorOut"],
    arduinoCppTemplates: [{"code": "pinMode({pin}, {mode})", "requires": []}],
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
