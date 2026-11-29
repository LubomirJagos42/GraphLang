/**
 *  @author LuboJ
 *  @description print(value)
 *  Prints value to console without new line (Console.output adds new line), output is flushed immediately.
 *  C++: std::cout << {value} << std::flush
 *  python: print({value}, end="", flush=True)
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {polymorphic} value - input port, Value to print (number, string, bool).
 */
HwRaspiZero.Console.print = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.Console.print",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // value
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("value");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "polymorphic";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Value to print (number, string, bool).";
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
        shape = this.canvas.paper.path('M28,17L72,17L72,41L28,41Z');
        shape.attr({"stroke":"#303030","stroke-width":1,"fill":"#303030","opacity":1});
        shape.data("name","Rectangle");
        // Label
        shape = this.canvas.paper.text(0,0,">_");
        shape.attr({"x":46,"y":29,"text-anchor":"middle","text":">_","font-size":11,"stroke":"none","fill":"#33FF33","font-weight":"bold","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"Console");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Console","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"print");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"print","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AexdCZgN17b+6xzimkn4zFoM3SQiLSIi5CFCBhm4LoLIhycekZjFzYsr5oQgvrgECTJ9eRGeeSZmEhkQY8c8NSIkIoQPferWv3Udp9vp03W660xd63y9zq7atfZau/5df609dbcL8hEEBIGoRUAIGrVNIxUTBAAhqDwFgkAUIyAEjeLGkaoJAkLQyD0D4lkQyBQBIWimEImCIBA5BISgkcNePAsCmSKQowmamJioi+R8DDJ9ymNYIUcTNIbbRaoeWgRixrojCLp9+3aI5DwMYoZl2aioIwiaDXykqCAQUQSEoBGFX5wLAoEREIIGxkeuCgIRRSAHEjSieIpzQcBWBISgtsIpxgQBexEQgtqLp1gTBGxFQAhqK5xiTBCwFwEhqL14Otya3L7dCAhBbUT0t99+w/Dhw5GQkIC8efMqqVixosq7ePGijZ7Cb6pLly6Ij4/HmTNnwu/cwR6FoDY1/rJly1ClShW88847qF27NmbOnKnkvvvuw6hRo1CvXj0cP37cJm9ixikICEFtaOktW7bgxRdfROnSpbFz5058/vnneOGFF5TMnz8fn332GQ4fPoxu3brhjz/+sMGjmHAKAkLQbLb0pUuXMGTIEGVlxowZqFSpkjo2vzRNQ/PmzfHSSy9h7dq1WLlypXlJUkEgUwSsEzRTU85UYMT85ptv0LRpU9SsWdMvCLly5UKrVq1QtmxZpB/DMbK2a9cOhQoVUmPWUqVK4c0334TvmJUvAdrnOHDfvn14/PHHlS7HuTxmnq/jK1euYPLkyeD4lzqUWrVqgdFc13VfVZw/fx59+vRBsWLFlE3W45VXXkFycnIaPX8ntLVp0yY0aNBAlaWf+++/368ff+UlL3MEXJmriEYgBH744QfcuHEDdevWBYmYke5jjz2GAwcO4LXXXvOqsCzHpl9//bXK//TTT/H0009j/PjxeOqpp24jycaNG9GkSRPExcWBuiTSd999p/L27t2r7LIuAwcORL9+/dCoUSOlN3bsWPz5559o27YtvvzyS6XHL46JGzZsiOnTp6NNmzZK9+WXX1ZddObz5UM9f0Jyvv/++8r36dOnQR8ffPCBIir9vPfee6COv7KSZx0BIah1rPxqmg9x+q6tX2WfTI5F+/btq3KWLFmCkSNHqij70UcfYdq0adi2bRsmTJiQ5iEnoViGOozI48aNw+jRo1UU5DiYxn755RfQHgln6vXo0QOcxCKx161bh2vXrqmXyqBBg9TYmGSfNGmS8k+bCxcuxNmzZzF06FAwGtNuemHUfvfdd9Xk1/fffw/66NixI/gS6dChgyrLl0f6cnIeHAJC0ODwsk37xx9/BCNo165d8eCDD3rtapqGZ599Fg888IAi2q+//uq9VqJECbRo0QKapnnzHnroIRW1SHhvpnHArvOpU6eMo5s/fIEkJSVh6tSpuOOOO3Dw4EGsXr0azz33HJ555pmbSqnf9evXV5GcZGPUT81Ok5Dw7B737t0bhQsX9l7LnTs3SFSPx4OlS5d68+UgawgIQbOGm7cUH0jvSRAHu3fvVtGRRExfrEiRIqhWrRoYDdVYMFXhzjvvVGPV1FOVuFwuRViTjCRxs2bNwKhWuXJlcEw4ZswY1b327XIeO3YMv//+uxo3p++a85wvDXaLT5w4ofyk/2IEpd7PP/+MefPmpRFGf+Kyf/9+FanTl5Vz6wi4rKuKpj8EOPnC/EOHDjGxLNevX1e6fMjVgYUvTuTkyZPHr6YZQWmP3VSOK7mxgCR56623UKNGDVSvXl11QWmAY1WmbrebSVDCSSt2t2mD3WROcvnKgAEDVNeYEfbq1atB2RbltAgIQdPiEfQZNyKwy8iZXD6wGRk4cuSIilavvvqqmqFlhKFuoDK8nhWhbRLmp59+UrPGc+bMUbPM7Pay+3n06FHvhFZKSkrQLvLnz6/WfIsWLar+lAzHqf6ES0oFChQI2r4UuIWAEPQWFlk6YmTiMgMfRv7do4yMcLzHMSDJU7BgQRXNNE3Dhg0bbity4cIFsAvJ7mqZMmVuux4oY82aNeBSDSeIqMfxIbu88+fPBydvaJtdW04YkWB8saSPcnxpcHzMepYrV45m0oimaWB52uFYNs1F44QTVqwDl4uMU/nJBgJC0GyAx6Jc++vVqxf4kHfu3Bn+urrffvstBg8ejLvuugtcxtA0Dewac5z3xRdfqMki2qJwnLho0SI1i/vEE0+gePHizLYsXPvMly+fWk4xu70sTNKRnOwis84cn3INlS+W5cuXU8UrXNvkBM/DDz+sti96L/gccPMF/XA5hUQ1L7H7y9ld+uaLy8yP2TTCFReC2tAAXOOcMmWKWrJgROW2P643fvzxx2D04noklzY+/PBD3HPPPcojIxvXO3lCHUab2bNng5sROLNLPW4g0LRbM7bUzUwY2bjksXnzZpDgrAPrwtlfEr99+/ZqMz/HqiNGjFCbGbjLiWXon+unnNll9BwyZIiaIfbnMzExUW2oYLSsU6cOuExDXyQ9Cd+pUye1DuuvrORZR0AIah2rDDU1TVPdR3ZxSQBuPOAD2r17d+zatQs9e/bEnj171OYD+HwYQdnF5WaFiRMnqu2Aq1atAtc6uS2wfPnyPtrWDjVNAyP6J598omZpWQfWhbOx3CPMzfyadpP0tM+uN18os2bNUv5Zjudbt25VSz0ZedU0Te1AYn3Zne3fvz/oi+unfPFwDZfd+YzKS741BISg1nCypMVZU24y4M4ac9KEs53cTFCyZEm/NvgbMHPnzlUTRyxDfW5a4JY7swAnWtgVpfDYzGfK7YWcLTXHnMzjzGzr1q3BJRDapHDCqGXLluA16pjCcS63BZ47d07NvDLlefqxL+1zRtj3PjRNA9dM169fr8rSDyeiSFQhp4lw9lIhaPbwk9KCQEgRcDRBQ4qsGBcEbEBACGoDiGJCEAgVAkLQUCErdgUBGxAISNDSpUt3ssGHmBAEBIEsIhCQoJqmzTBm83YJUbOIrhTLEAG5YA2BgARNNVFdiJqKhCSCQJgRsEJQ/K1iAqvlOKJyjVGkptrkH0oc+HCJ+EfAEkErfrIcpf85BnnujqcVxxGVNy0iCEQCAUsERYoHhZ9siUozl6HUwNFC1Ei0lPh0JAKWCOq54YF+IwUeIy3cpAXu/nAJSvV/G3kqVCFo6SMq80QEAUHABgQsEVQ3IqieooORlKlunBdq8nfcPXUxSvYdJUS1oSHEhCDgDwFrBDUip54aQZnqPueFGjdH3KSFKNF7BO6Ik4jqD2TJEwSyioA1gnqMLi4jaGqqp6ZITXle6LEWqPDv+SjRk0StzPqorm9cXJxetWpVPTExMezCSogIArGMgDWCGtGTkdNjpBQeU3hM4TFFHRukhdEbjmVQYrjuUvUchoA1ghrRk1FSN1LfqOl7fnH1PBzv+Xec/fdgXDt+kDDt1nW987Fjx7SkpCRtx44dYRdWQkQQiGUErBHUiJy6z7iT0dI8/8Mg5ok+BjEnv4VrJ24RMzk5+b5Tp07NjGVwpO6CQKQRcFmpACOlbszc6oygqenFNfNxsn8rnJsy1CCm+puwKmIKMa0gKjqCgDUErBHUiKCe1Ah6ce0CnBzYGuemDcO1k0JMazCLlgMQCMktWiOoMfFzaf1CJP/vCzj/0XBcF2KGpDHEqCCQHgFLBD01qB3OzxiB68mHWV66skRBRBAIAwKWCCrEDENLiAtBwA8CVggqEdMPcJIlCIQDgYAE5TqmzMqyGUQEgcggEJCgso4ZmUYRr4KAiUBAgppKkgoCgkBkEBCCRgZ3r1fX2y64prugPXLz/6V4L8iBIGAg4DJEfiKJQF5Ae0CDa6IL7oVuaP8wiOqGfLwIOPtACBot7c+WKAe43nTBvdoN1wAXcGe0VE7qESkEjKcgUq7FLxHwDPNA/0wHfjXOjMT4BooAWjsN7qVuuCa4oN2vQT7ORMDlzNuOorv+DfCM9yClaQo8fQ2ybjNYei21fnkArYGmxqiuL13QGglR4bCPy2H3G9W3q6/T4flvD1IaGWR93wOcMKprJHADWoIGraYG+TgLgcgS1FlYW7/bvwFaUYOMd0A+DkdACBpFD4DWUFPdWfcyN7QOGlACAFsoBdD36dC3GN1fI0t+nIMAm985dxuNd2rM1Lr6uuBe6YZrvEstucCMnFcMYq7X4WnvgaedB/q3QtBobMJQ1skVSuNiO3MEXINdN6NlcUNXM4Q/5w1iGjO7Kc8YY9HeBjF/FmISFieKy4k3HZX3zMkgY1LIM9KDlCcMYhozuzBmeENWVzEcEwgIQSPdTOzGGksrntcMYj6XAn2OES2NMWekqyX+owMBIWiE28HzhkctrcgEUIQbIkrdC0GjtGGkWoIAERCCEgURQSCcCAThSwgaBFiiKgiEGwEhaLgRz4Y/7REN7o1uuLcHIUvd0CqZ6zeQT4wh4Iqx+kp1BQFHISAEjaHm5kxvyqMpSKkZhDxtLN0cMpZuYug+paq3EBCC3sLCliMxIgjYiYAQ1E40xZYgYDMCQlCbARVzgoCdCAhB7URTbAkCNiMgBLUZUDEXOQTC5blMmTJTypYtWyUc/oSg4UBZfOQ0BP5H1/X9BlE/CDVRhaA57dGR+wknAt1CTdSABC1dunSncN6t+BIEYhSBkBE1IEE1TZthhPFdQtQYfWyk2uFGwHaiBiRo6t1VjwKiplZFEkEgJhCwjahWCIqEhEJERYhKFEQEAesIZJuolgi6atnjGDu6FhLihajW20Y0BQEvAlkmqstrItCBR0frluWxamljjH2npmOIun37doiEHoNAj14OuxY0US0R1JOSgpviwT9alMOKRQ0xZlQi4qtIRM1hD5C/25E8+xGwTFRLBIURQW+KBzdTHa0Noq5c2ABjRpKoBXkLMkYlCiKORWDtssfQvk1cMPefKVEtEVRP8UCJJzX1OW/1fBmsmPdfGDO8BuIrC1GDaR3RzVkIVCifFyP+VR1rljRE+9blg7m5DIlqiaDQdW/kVBHUz3mr58saRH0UY4alJWpcXJxetWpVPTExMewSDEKiG7sIhPvZyhCp1J7m3eXzYcQgg6iLG6B9q+wR1RJBPUbEtCq6EWUBg9AZ3oVcEARyJgLpOUIu6AxmWb9d9b+zMi/ONwMdMTUl3fmc+SfxVMtNGDhkN/YfvESbu43KdT527JiWlJSk7dixI+zCSojkfATC/WxliGgqN44evYx/jdyDxs9txBdzTmSo7ufCFE3T4pOTk7ufPHnyAK9biqBq/GlEUZUaEVKlqeezFxjEbLUZA4caxDx0iTYVMQ0n9506dWomM0QEAScgcOTIJQwiMZtnn5gmXpYIqsadqW8HGASFcTxnQTKebvMN/jlsD/YLMU08JXUwAo+33Iz/m3syGARui5jpC1siqMdnHXT2wmQ81dYg5oi92H9YImZ6QOVcELCAQKbENG1YIigj5v8vOo1mL27FGyOTcODwTmG5hwAABQxJREFUZZaXrixRyLLYW/DMmTOIj49H3rx5lSxZssRWBxcvXsSQIUOwc+dOW+06zJhlYpq4WCJosw7f4423k4SYJmoOSlOM3tNXX32FKlWqYOLEieC5g27frlsNmpimY0sEPXBEIqYJmNNSRszu3buDEdRp927D/WaZmKZvKwSVrqyJVhSnJUuWxP79+3HlyhUlzZo1i+La5viqZZuYJkIBCcp1TFkuMaHKXuo7RuRY8ciRI5g8eTIqVqyoxoz58+dHixYtsG/fvtscjRs3TulwfNmlSxesWLEC5cqVU3ksP2vWLPjap57vGJTHzKM0bdoU586dU74TEhKUDfpu0qQJtm3b5vV96dIlUPeRRx7BX3/9pfKZ8px2WCeVGZNfIau0bcQ0axiQoLKOacJkb8oo16tXL/Tr1w+nT58GPx5j+Wr58uWoU6cOFixYwCy/snHjRnTs2FGRjAos73IFbEaqeeXo0aNo1KiR8n38+HGVT9+bNm3Co48+isWLF6s8+QoKAduJaXq33rJmCUmzjQAj2KpVq/zauX79Onr06IG9e/fC34ekunDhgvdS7dq10bBhQ+95ZgcnTpzAwYMH/aqRqNOnT8fVq1f9XpfM2xAIGTFNT0JQE4kwp4x6kyZNUpMvJOywYcPAPFbj/PnzmDt3Lg/9Sr169RTJGIk3bNiA4sWL+9XLKLNs2bIqUrIbu2vXLtSoUcOrumfPHvAFUKBAAaxcuRJbtmxBvnz51HWmPKdfRn+V6cyvqem35IUKBiFoqJDNxO7rr7+OTp06IXfu3OAYsH///ujatSvMD4lHApnnZmo8GGDZMmXKmFlBpSzPF0Pjxo3hdrtRuXJl9OnTJygbTlc25mW6mXtlQ41FziNoqBGzwT5JwvEeU9Mcj327qhwr+iNoqVKlcO+995rFgk6LFCmC8uXT/gpUwYIFg7YjBcKDgBA0PDin8cJZ0KJFi6bJ40muXLmYBBRGPUpApQAX2XUlSQOoyKUoQkAIGoHG4HLF2bNnb/N848aN2/LSZ1SoUAEkWfp8Oc+ZCAhBI9SuXFIx1pm93nm8bt067znHhtL19MLh2AMhaISaftq0aRg7diwuX74MLq3MnDkTzDOrww0BnDwyz6MhvXbtmpp1Zn1Z79vqJBm2IyAEtR1Sawa55jh48GAUK1YMhQoVUmufzGNpbttr27YtDyMuHO9SWBF2wZ988klVX260YJ5IaBEQgoYW3wyt169f37vu6avEZZcJEyagUqVKvtkRO46Li0PVqlUj5t/pjoWgEXoCevfujdWrV6NWrVqqBtykwOi0detWPP/88yovGr4KFy4M7i5i3VhH1okbI7iPV371jGiEVoSgocU3oPW6deuCe2C5M4djunnz5qFatWq3leGuHepQuLvH3yxuyQC/zcLfbGFZCn/jhbq+TjK7zt8FZd1YR9rgdsMBAwaojQ6+duTYfgQsE9R+12JREBAEMkNACJoZQnJdEIggAkLQCIIvrgWBzBAQgmaGkFwXBCKIgBA0TOBzYoYTNJxkoXBixqpr0XMuAkJQ57a93HkMICAEjYFGkio6FwEhqHPbXu48BhBwBEFr1qwJkZyHQTj4FWkfjiBopEEW/4JAVhHI0QTdEYH/SSo+5f/AZpWM/srlaIL6u2HJEwRiCQEhaCy1ltTVcQg4maCOa2y54dhDQAgae20mNXYQAkJQBzW23GrsISAEjb02kxo7CIH/AAAA//9xzHtOAAAABklEQVQDAGYyyuOH1n5JAAAAAElFTkSuQmCC",

    jsonDocument: [],

    docString: "<b>print(value)</b> - HwRaspiZero.Console.print<br/>Prints value to console without new line (Console.output adds new line), output is flushed immediately.<ul><li><i>value</i> - Value to print (number, string, bool).</li></ul><i>Tip:</i> For arrays use Console.output.<br/><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["value"],
    raspiOptionalInputs: [],
    raspiOutput: null,
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "std::cout << {value} << std::flush", "requires": []}],
    raspiPythonTemplates: [{"code": "print({value}, end=\"\", flush=True)", "requires": []}],
    raspiCppImports: ["#include <iostream>", "#include <string>"],
    raspiPythonImports: [],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
