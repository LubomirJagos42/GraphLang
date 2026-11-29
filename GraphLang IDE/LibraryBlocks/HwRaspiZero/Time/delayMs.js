/**
 *  @author LuboJ
 *  @description delayMs(ms)
 *  Stops program for given number of milliseconds.
 *  C++: usleep((useconds_t)({ms}) * 1000U)
 *  python: time.sleep({ms} / 1000.0)
 *  Error ports errorIn/errorOut are used to define execution order (python passes error value through).
 *  Translation (C++ and python) is done by templates in HwRaspiZero.CommonParent.raspiTranslate().
 *  Shape is simple and editable in shape designer (init/createShapeElement/createSet are in shape designer format).
 *  @param {int} ms - input port, Wait time in milliseconds.
 */
HwRaspiZero.Time.delayMs = HwRaspiZero.CommonParent.extend({

    NAME: "HwRaspiZero.Time.delayMs",

    init:function(attr, setter, getter)
    {
        this._super( $.extend({stroke:0, bgColor:null, width:100, height:60, flagAutoCreatePorts: false},attr), setter, getter);
        var port;
        // ms
        port = this.createPort("input", new draw2d.layout.locator.XYRelPortLocator(0, 33.333333));
        port.setConnectionDirection(3);
        port.setBackgroundColor("#37B1DE");
        port.setName("ms");
        port.setMaxFanOut(20);
        if (!port.userData) port.userData = {}
        port.userData.datatype = "int";
        port.userData.connectionMandatory = true;
        port.userData.docString = "Wait time in milliseconds.";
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

        // Circle
        shape = this.canvas.paper.ellipse();
        shape.attr({"rx":12,"ry":12,"cx":50,"cy":29,"stroke":"#303030","stroke-width":2,"fill":"#FFFFFF","opacity":1});
        shape.data("name","Circle");
        // Line
        shape = this.canvas.paper.path('M50,29L50,20');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Line
        shape = this.canvas.paper.path('M50,29L57,29');
        shape.attr({"stroke-linecap":"round","stroke-linejoin":"round","stroke":"#303030","stroke-width":2,"opacity":1});
        shape.data("name","Line");
        // Label
        shape = this.canvas.paper.text(0,0,"Time");
        shape.attr({"x":50,"y":9,"text-anchor":"middle","text":"Time","font-size":10,"stroke":"none","fill":"#080808","font-weight":"normal","stroke-width":0,"opacity":1});
        shape.data("name","Label");
        // Label
        shape = this.canvas.paper.text(0,0,"delay");
        shape.attr({"x":50,"y":51,"text-anchor":"middle","text":"delay","font-size":12,"stroke":"none","fill":"#080808","font-weight":"bold","stroke-width":0,"opacity":1});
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

    symbolPicture: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOgAAACICAYAAADtXaciAAAQAElEQVR4AexdCbhN1dt/rylTxpQpVxmbdElpEBniE8l0JSSSx59CqFT4fDKkQoZSlDKVJ0XGfIaQ6DNl7M81ZrooPGZ6DPd8+7fcdf5r73vOufucu6dzzuuxzprf9a7fvr+z1nrX2utkI/7HCDACnkWACerZR8OKMQJETFD+K2AEPIwAE9TDD4dVYwSYoO79DXDLjECmCDBBM4WICzAC7iHABHUPe26ZEcgUgZgmaFJSko9d7GOQ6V95FBeIaYJG8XNh1e1FIGqkxwVBt2zZQuxiD4OoYVkWFI0LgmYBH67KCLiKABPUVfi5cUYgNAJM0ND4cC4j4CoCMUhQV/HkxhkBSxFggloKJwtjBKxFgAlqLZ4sjRGwFAEmqKVwsjBGwFoEmKDW4hnn0rj7ViPABLUaUZPycHCiaNGilCdPnkwdys2cOZPgv/LKKyZb4GKxgAAT1KWnWKRIEerUqRO9/PLLfle1alWhTb169fxpyEe5ggULijz+iC8EmKAuPe/ExEQaOXIkffrpp37XsmVLoU23bt38achHuWeeeYZOnz5NX375pSjDH/GBABM0Pp4z9zJKETBP0CjtYKyoLdes6hoU4QYNGogXAZo3b0758uUT69n69evT3r176cyZM9SjRw8qUKCASK9Zsybt2LEjAySpqanUvXt3f7kSJUrQgAED6NKlSxnKcoKzCDBBncXb8tZARJDz2rVrNHnyZLGuXbt2LbVq1YoaNWokiDpp0iTCtBkk79ixI508edKvx+bNm6lGjRo0Y8YM6tKlC02bNo0wnR41ahQlJyfTuXPn/GU54DwCTFDnMbe0xRMnTlCLFi1o3rx51KZNGxo3bhw1a9aM9uzZQ+XKlaMFCxaI9NGjR9Mbb7xBu3bt8o+iV65coWHDhhH8n3/+mSQpQfTp06fTqlWraPz48Zbqy8LCQ4AJGh5eniudI0cOMVpmz55d6IZ49erVRbh169aUM2dOEcZHtWrVyOfzCUIinpKSIkgI45Ssg3Q4TJNhVV68eDGdPXsWSexcQIAJ6gLoYTcZokKuXLnE+tJYBPurpUuX1iWDvGrCsWPH6PLly3T16lWaO3cu/fjjj363bNkyunHjBmF9irWsWo/DziGQzbmmuCU7EMDhBRh1jLITEhIoW7bQjxcjKGn/vvvuO2rbtq3OdejQgbZt20YXLlzgEVTDyK3/oZ+gW1pxu44gUL58edEO1plYhwZy2HvFVFcU5A/HEWCCOg65dxosVqwYYdq7YcMGsTZVNcO6s1atWoRTTSCpmsdh5xBggjqHtedaqlKlCj322GM0e/ZsWrdunV8/GJJw9nfjxo2EMjiW6M+Mt4DL/WWCuvwA3Gw+f/78NHz4cIKhqWHDhtS3b1/6/vvvCQcg+vTpQ5gC9+7dmxISEtxUM67bZoLG9eMnwvbKpk2bqH379vTFF18QjEMgaadOnWj58uVUpkyZOEfI3e4zQd3FX9c6RjAYaho3bqxLRwSGGqwF1cPyCONAQvHixVHE7yAHZVHHn6gFIDeQ/FKlStGECRPo/PnzYo8UPuJ33HGHVov/u4kAE9RN9LltRiATBOKaoJlgw9mMgOsIMEFdfwSsACMQHAEmaHBsOIcRcB2BkAQtWbJkJ9c1ZAUYgThGICRBExISvtIsfDuYqHH8F2JT11msOQRCEjRdxP1M1HQkPOJha2XWrFk0ZMgQ6ty5s3jB+vHHHye8TgaHMF66Rh7KoCzqeER9ViMMBMwQlHLfXQkimahAwSW3fft2+uijjwQZn3/+eXr//fdpzpw5hBsRjh8/LvYvcUQPDnudSEMeyqAs6oC0kAFZLnWDmw0TAVMEvXvq/1LJtz+kW+6qCPFMVKDgkFu6dKkYJV966SX69ttvCcSLtGnUhQzIwugK2ZHK4nrOIGCKoHQjjQr+V0sq9/ViKtHvAyaqA88Gb5iARP369ROjpNVNYnSFbLSBtqyWz/KsQcAUQdOup5Hv+g1K0/yCTzenu75YRCXeeJ9uKVsBWhhHVKSxywICmIZ27do1KDFz585NtWvXpp49e9Inn3wi7iNas2aNKA/iIYw7ipCHMiiLOhTgH8qjLbQZIJuTXEbAFEF92gjqu+EjjKTwfVq8wNMt6K6JC6l4n+FMVIseIgw57dq1E1PZQCJBNBAJt/aNGTNG3OD3xBNPiAPtuHJTM+aJN08QxiF35OHQO8qiDupCRiDZmPqibegQKJ/T3EHAHEG1kdOXPoLC9ynxAvWaUeKn8+mO14dSrkQeUSN9jKtXr6aOHTvSzp07M4jA9Zl4PxNEw2Vega4ymT9/PtWtW1c4hI1CUAd1IQOyINNYBm1DB+hizOO4OwiYI2iaNsXFCJru+9J9SvcRL1C3OZX9ZC7d0RNELY/eiKlvYmKir3Llyr6kpCTHHZSIBgdjTa9evYQlVtUX72Nimop3NjUM1awMYRAPl3vBIZyhgJIAWZAJ2WhDyRI6QBfopKZz2B0EzBFUGz0xcqZpPhzCcAjDIQwnwhppSZsNu9Od6GsVoxWMNUbNcdctLvPCNNWYFygOYhKRyFLDIiHIB2SjDbRlLAKdoJsxnePOImCOoNroiVHSp/nqqKnGzy//kQ73bEF/f/LfdPXwPvTiD21P7uVDhw4lpKSkJGzdutVxByW87LDee/vttzOoCMPOwIEDM72VL0PFCBIw9UVbaNNYHbpBR2M6x51DwBxBtZHTp6w7MVrK+DmNmEd6a8ScMIiuHvkPMVNTUx84duzY1851JfpaGjx4sJhSqpqDFDDsqGlOhNEm2lbbwoEH6KimcdhZBLKZaQ4jpU+z3Powgqb751fMpaNvJNOpzwdrxNwPMWLEZGICiswdLKowyqglMYrhxI+a5mQYbUMHtU3oCF3VNA47h4A5gmojaFr6CHp+5Tw62q81nZr0Hl09ysSM5FHhYAC2NdS6WAdiFFPT3AhDB+iitg1dobOaxuEMCNiSYI6gmuHn4i/zKfXdNnT6yyF0jYmZpYcxceJEXX1YUvv3769LczMCXaCTqoNRZzWPw/YhYIqgxwa0pdNfDaVrqQegCU9lgUKEDtsXOL2jVn/99dcdMQipbYYKw3AEndQy0Bm6q2kcth8BUwRlYlr3ILCtoUrDgQFsd6hpXghDJ+im6mLUXc3jsD0ImCEoj5gWYY/XvDASqeJwD60a91LYqBt0Rx+8pGOs6xKSoNjHZKss/gSscUuWLNEJwrlYnOrRJXooAt2go6qSsQ9qHoetRyAkQXkf01rAV65cqRPYpEkTXdyLEaOOxj54UedY0ikkQWOpo273BSdy8MK01AOvf+Fwu4x71YeO0FXqhz6gLzLOvr0IMEHtxdcvfevWrf4wAjVq1PCU5RY6BXKw6EJXNc/YFzWPw9YiwAS1Fs+g0nbv3q3Le/DBB3VxL0eMuhr7Yq/u8S2dCerQ8z948KCupYoVxf1OujSvRoy6GvviVb1jQS8mqENPEWs3tak777xTjXo6bNTV2BdPKx/lyjFBHXqAZ8+e1bVUtGhRXdzqCH56MBwHY1Cgmxigl1FXY19Qhp09CDBB7cE1g9R//vlHl5Y3b15d3O0IXvIOdhODUVdjX9zWPZbbd5egsYysw33DhWEON8nNOYAAE9QBkNGEupeI+OXLl+FZ5p577jlxo1+kAgsXLkzGA/JSllFXY19kOfatR4AJaj2mASUWKlRIl3769GldPKuRQYMGiXtxt2zZQpG4FStWUNOmTQOqYdS1UKFCActxovUIMEGtxzSgxBIlSujSjxw5oot7OWLU1dgXL+se7boxQR16gmXLltW15PpxOZ02oSNGXY19CV2bc7OCABM0K+iFUbdSpUq60tu2bdPFvRwx6mrsi5d1j3bdmKAOPcGkpCRdS+vXr6e0tDRdmhcj0BG6qroZ+6LmcdhaBJig1uIZVBqOy6lrN+wlwjATtIJHMqAjdJXqoA/oi4yzby8CTFB78dVJr1Onji6+cOFCXdyLEaOOxj54UWfP6xSGgkzQMMDKatGGDRvqRPzyyy+UkpKiS/NSBLpBR1UnYx/UPA5bjwAT1HpMg0qsUqUKVatWTZc/bdo0XdxLEaNu0B198JKOsa4LE9ThJ4zb29UmFy9eTPjtTjXNC2HoBN1UXYy6q3kctgcBJqg9uAaV2qBBgwyj6JgxYzxl0YXlFjqpncDoCd3VNA7bjwAT1GKMzYjr2rWrrti+ffto2LBhujQ3I9AFOqk6GHVW8zhsHwJMUPuwDSr5kUceobZt2+ry58yZQ19/7f6PwUEH6KIqB12hs5rGYWcQYII6g3OGVt5880269957denjxo0jN29vR9vQQVUKOkJXNY3DziHABHUO6wwt4Q2UPHny6NJHjBjhykiKkRNtq8pAN+iopnHYWQSYoM7irWsNJ3KMpEABjGJDhgxxxHAEgxDaQptoW3XQDTqqaV4OO6VbqVKlPi9dunQFJ9pjgjqBcog2atWqRR988EGGElgHYlsD2x0ZMi1KgGy0gbaMIqETdDOmc1wg0NXn8+3RiPqZ3URlggq83f3A9sXYsWMJU0pVE1hSX3vtNXr33XctPXGEE0KQCdloQ20TOkAX6KSmczggAv+ym6ghCVqyZMlOAdXiRMsRwGg1ZcqUDIYjNIQDAy+88IK4kmT58uURTX0xlUVdXGsCWZAJ2aqDQQg6QBc1ncOZImAbUUMSNCEh4SttGN/BRM30AVlSAOu9b775JsMWjBSOc7GwqOK3O0E0GHYwTT18+DBdunSJtG9z4RBGGvJQBmVRB3UhQ8pTfWyloG3ooKZzOCwELCdqSIKmq3a/B4iarkp8eCDSxIkTM5w4kr3H618gGgw7mKbiwrCaNWuK8jjxgzDSkIcyKIs6sr7qozzaQptqOoezhIBlRDVDUKpUqQC0ZaICBYccDgZMnjxZGJBAIqubhUwYgtAG2rJaPssTCGSZqKYIumxxfRr5wUNUqSITVcDu4AeMNSDR1KlTxdQXL0xH2jzqYioLWZAJ2ZHK4nphIRAxUbOZaibNR61blqFlP9WjkSOqMlFNgWZtIbzmhWnoTz/9JE4bvfPOO9SiRQsxrQXxYH3VliLiblyEkYZREmVQFqeEUBcyIMta7ViaSQTCJqopgqbduEE3XRq1an4nLVnwFH04PIkqVuAR1eSDsbQYDDmtW7emgQMHEkZCEO+3334T9+Ju3ryZEEYa8lAGZVEnQiW4mvUImCaqKYKSNoLedGl00/dRa42oS+fXpg+Hgai3ogu8RgUK7OIWgZWL61K75xPD6X+mRDVFUN+NNBIuLd1X4snPlaIlP9aiD4dUoYrlmajhPB0uG1sIlC2Th4YOvJ9WLHqK2rUuE07nghLVFEG1zTX/yClGUJ8vQzz5udIaUZ+kD9/TEzUxMdFXuXJlX1JSkuMuHIS4bPQi4PTfVlCk0mead5XJS0MHaERdWJvaJWeNqKYImqaNmGadTxtliTQCB+0FZzACsYmAkSPgw9jOKgAACIpJREFUAg6PZKG3ZIqgwUZNkZ7+rfHD3KPUqOUa6vc/f9CefReh0x+aci8fOnQoISUlJWHr1q2OOyjBLvYRcPpvKyii6Vw4ePASDRz2b6rX9Ff69oewfoPnc80SXzE1NbXb0aNH96IdUwQV609tFBW+NkIKPz3+/TyNmMlrqd9gjZj7L0KmIKbWyAPHjh1z/4oAaMSOEXAAgT//vEgDQMxmWSemVNcUQdWRkjSCkvZN8cO8VHrm+f+jt9/7N+1hYko82Y9jBOq3XEsz5xwNB4EMI6axsimCpin7oN/PT6VGL2jEHLqT9hzgEdMIKMcZARMIZEpMKcMUQTFizl5wnBq3X0/vDEuhvQcuoT5PZYFChO7ixYuEo3Y49QM3atSoCCXdrHbixAnCYQTIglu0aNHNDP70EgKmiSmVNkXQxi9upHfeT2FiStTYZwTCQyBsYkrxpgi6908eMSVg7DMCYSAQMTFlG2YIylNZiRb7jIA5BLJMTNlMSIJiH5O3SyRUkfnnz5+n/v37E94uwdoQPuJIz0zirl27xBsrBQoUEPcVwW/atCmtWbOGtGeTWXVd/g3N0Dd79mx66KGHhCzoAodfy8atflIfyO3du7e/TIcOHej69es6WYh89tln/jJYS1+8KAyGyIoCZ5uKlhFTahiSoLyPKWGKzMe1I7hqZPTo0XT27FkhBD7itWvXpr17xV60SFc/QJLp06dT9erVCXcHXbt2TWTDX7ZsGT399NOEV8gQFxmZfKBcz549qX379rRz505daeg4fPhwatOmDZ07d068rpacnEw5cuQQ5XBtirZpLsLy48qVK0IvGW/evDnlz59fRuPRt5yYEsSQBJWF2A8fAfwRYyQy3ponJeGPHpZXGVf9TZs2iQvCcNGXmq6Gx44dS1OmTFGTgoZXr17tL/vwww8TdMKIN3XqVMqW7eafwMqVK+nXX38VMu677z6qWrWqCGtf0rRx40YRlh8HDhzwpxUuXJjq1Kkjs+LNt42YEsibT0fG2LcMge3btxNu0ZMCmzRpQpiygrjwMbLKPNXHdHL8+PF0+fJlkYxyKI962nKDcI+tyNA+MMpi1NOCQf9jNMbL2pLsb731FpUqVYqyZ89OjRo1okcffdRfd/fu3SJcsGBBsQUkItrHggULdNNcEB4zAS2L6tevT+XLl0cwntxE45E8uzrPBLUJ2fXr19PVq1eF9HLlytHHH39MZcuWFXH4GAELFSok4urHX3/95f+9UKwRcW8QyqNMkSJFxK+glSxZElFxV+6hQ4dEONiH9odEkyZNIhAcDl8UsizWpXAyrvqYtkr91GkuZGDaLcs+++yz/umwTIt1X/ui/Jc2Awq8PrG487FHUIsBilQcRlBZF2tJjFoyDj8xMZEeeOABBHXu77//9q9XQQbc0AeiSofRCtNOVLpw4QIdOWL+MDZu9sPoB6PQk08+KUZSfJFAltHdfffdhOkw0tGenOaq01sYmLCWRhl29iDABLUHV51UGFwwkqmJMKqUKRPWu4Jq9bDCZ86coe7duxPWiw0bNiQYhbDOldPeQMLwhQCLscyT01wQXE5vsfYsVqyYLMK+DQgwQW0AFSJz5swJTzhcJI21pYikfyANI1N6NKAHQm3ZssU/PcWIanSNGzcOWFcmwoKL+3FxgbVMw1bPq6++SrNmzaJQV25ifSmn05jmwuosp7f40oG11/jFI9tg3xoEmKDW4JhByj333ONP27BhA2lrFn8cgYMHDxLIh7DqsO679VZxdQxh5AtURi2fWRgGJmzNoBzIBMvt/v37aeTIkcL6essttyAroCtdujTBSIVMfJnAKCWnurDywtqLPHb2IcAEtQnbGjVqUK5cuYR0/HFjiglSwqq6Y8cO6ty5s3+tKQqlf2B0wx9/epT69OlDS5YsIRhzMOoOHjzYf0AgKSmJsGaVZQP5qAeHvNtvv12sK0FUxHE4IZSRCaMk9k5l+TFjxvh1xu+7wNoLOX7HAcsRYIJaDulNgbiTVt0SwT4jRtW8efOKaeW2bdtuFjR85s6dmzAllfuTWO81a9ZMHAS47bbbaMSIEf4amKaCdP6EAAGsJeUoCQvxjBkzxJT55MmTgvw4qCCrgbAyLH18CeAtGcTx5QIfozz/wBKQsN8xQW3CGGvQQYMGiYulAzWBP3LsQwbKq1u3rjDkBMqTaV26dKGOHTvKaFAfltYXX3zRnw8DEbZrYKCaN2+ebotkz549uv1OVMIXQL169RD0u6eeeoog15/AAdsQYILaBi2JbYylS5dS3759CYREUyBuq1atCNZQub5DuuowpezVq5e4iBokzpcvnz8bPxGIURD7qpDlzwgSgKyhQ4cSjhdi+iyLYYSfOXMmrVu3Tlh3kb5q1SqShxUQlw4XX8vpOtJwWz2mvwizsxcBJqi9+BLIBYIcP35cTC0xjYSxpUKFCoK40ioLEhtVwZQYv3596tQpURdlf//9d2rZsqU4CaSWL168OGEERBk41boLInfr1o2wh4k8OFhlMXWGoQdrZKRBR8RVuQirFmhYdeX+KPLY2YuAaYLaqwZL9xoCkpQHNWszpuryVBRGfVh3vaZvrOrDBI3VJ5vFfvXo0UNYizGKY7SFOEyXYdXl6S3QcMYxQZ3BOepawZFCo9I4mIDTQ8Z0jtuHABPUPmyjWjKOIsqtHhi4sEaeMGECYT0b1R2LMuWZoFHwwNxQsWvXroSDEdJ4BEMXDF5u6BLPbTJB4/npc989jwAT1POPiBWMZwSYoPH89LnvnkcgLgiKw+fsqop7hmIJByfY5XYbcUFQt0Hm9hmBSBGIaYJudeE3SblN/h3YSMkYqF5MEzRQhzmNEYgmBJig0fS0WNe4QyCeCRp3D5s7HH0IMEGj75mxxnGEABM0jh42dzX6EGCCRt8zY43jCIH/BwAA///esUOYAAAABklEQVQDAKKJbfI8BBw1AAAAAElFTkSuQmCC",

    jsonDocument: [],

    docString: "<b>delayMs(ms)</b> - HwRaspiZero.Time.delayMs<br/>Stops program for given number of milliseconds.<ul><li><i>ms</i> - Wait time in milliseconds.</li></ul><i>Tip:</i> Use errorIn/errorOut wires to place delay exactly between other nodes.<br/><i>Targets:</i> C++ (g++ on Raspberry Pi / Linux) and python 3, no extra library.<br/><i>Wiki:</i> Documentation/raspizero_wiki",

    /*****************************************************************************************************
     *  Translation templates, used by HwRaspiZero.CommonParent.raspiTranslate()
     *****************************************************************************************************/
    raspiInputs: ["ms"],
    raspiOptionalInputs: [],
    raspiOutput: null,
    raspiErrorPorts: ["errorIn", "errorOut"],
    raspiCppTemplates: [{"code": "usleep((useconds_t)({ms}) * 1000U)", "requires": []}],
    raspiPythonTemplates: [{"code": "time.sleep({ms} / 1000.0)", "requires": []}],
    raspiCppImports: ["#include <unistd.h>", "#include <chrono>", "#include <ctime>", "#include <cstdint>", "#include <string>"],
    raspiPythonImports: ["import time"],
    raspiCppHelper: "",
    raspiPythonHelper: "",

});
