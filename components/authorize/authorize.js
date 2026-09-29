Component({
    options: {
        multipleSlots: true // 在组件定义时的选项中启用多slot支持
    },
    properties: {
        scope: {
            type: "String",
            value: ""
        },
        desc: {
            type: "String",
            value: ""
        },
        title: {
            type: 'string',
            value: ""
        }
    },
    data: {
        desc: '',
        authType: '',
    },
    methods: {
        showModal() {
            var t = this;
            wx.getSetting({
                success(res) {
                    if (!res.authSetting.hasOwnProperty(t.data.scope)) {
                        wx.authorize({
                            scope: t.data.scope,
                            success() {
                                t.triggerEvent('success', {});
                            },
                            fail() {
                                t.triggerEvent('fail', {});
                            }
                        })

                    } else if (!res.authSetting[t.data.scope]) {
                        t.show()
                    } else {
                        t.triggerEvent('success', {})
                    }
                }
            })

        },
        show() {
            let t = this;
            wx.showModal({
                title: '提示',
                content: t.data.desc,
                success(res) {
                    if (res.confirm) {
                        wx.openSetting({
                            complete() {
                                wx.getSetting({
                                    success(res) {
                                        if (res.authSetting[t.data.scope]) {
                                            t.triggerEvent('success', {})
                                        } else {
                                            t.triggerEvent('fail', {})
                                        }

                                    }
                                })
                            }
                        })
                    } else if (res.cancel) {
                        t.triggerEvent('fail', {})
                    }
                }
            })
        }
    }
})