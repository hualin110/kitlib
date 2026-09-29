const config = require('./../utils/config.js');
const staff = require('./staff.js');
var userInfoStorageKey = 'user';
var wxUserStorageKey = 'wxuser';
var wxUserProfileKey = 'wxuser_profile';
var userInfo = {
  userId: '',
  imUserId: '',
  token: '',
  phone: '',
  avatar: '',
  nickName: '',
  userToken: '',
  staffInfoVersion: '',
  isStaff: false,
  staffNo: '',
  staffID: '',
  staffName: '',
  staffCityCode: '',
  staffCityName: '',
  storeID: '',
  storeName: '',
  regionId: '',
  scopeId: '',
  staffType: '',
  ready: false
};

var wxUserInfo = {
  openid: '',
  avatar: '',
  nickName: '',
  telephone: '',
  unionid: '',
  userToken: '',
  ready: false
};

function getWxUserProfile() {
  return new Promise((resolve, reject) => {
    wx.getStorage({
      key: wxUserProfileKey,
      success: function (res) {
        if (res && res.data) {
          return resolve(res.data);
        }
      },
      fail: function (err) {
        return resolve();
      }
    })
  });
}

function saveWxUserProfile(info) {
  setUserStorage(wxUserProfileKey, info);
}

function getWxUserInfo() {
  return new Promise((resolve, rejected) => {
    if (!wxUserInfo.ready) {
      let {
        openid,
        unionid,
        telephone,
        userToken
      } = getWxUserStorage() || {};
      getWxUserProfile().then((info) => {
        if (info) {
          setWxUserInfo(
            Object.assign({
              avatar: info.avatarUrl,
              nickName: info.nickName
            }, {
              openid,
              unionid,
              telephone,
              userToken
            }));
          return resolve(wxUserInfo);
        } else {
          setWxUserInfo({
            openid,
            unionid,
            telephone,
            userToken
          });
          return resolve(wxUserInfo);
        }
      });
    } else {
      return resolve(wxUserInfo);
    }
  });
}

function setWxUserInfo({
  openid,
  unionid,
  avatar,
  nickName,
  telephone,
  userToken
}) {
  wxUserInfo.openid = openid || wxUserInfo.openid || '';
  wxUserInfo.unionid = unionid || wxUserInfo.unionid || '';
  wxUserInfo.avatar = avatar || wxUserInfo.avatar || '';
  wxUserInfo.nickName = nickName || wxUserInfo.nickName || '';
  wxUserInfo.telephone = telephone || wxUserInfo.telephone || '';
  wxUserInfo.userToken = userToken || wxUserInfo.userToken || '';
  saveWxUserInfo({
    openid: wxUserInfo.openid,
    unionid: wxUserInfo.unionid,
    telephone: wxUserInfo.telephone,
    userToken: wxUserInfo.userToken
  });
  wxUserInfo.ready = true;
}
/**
 * 设置当前用户信息
 * @param {Object} info 用户信息对象
 */
function setUserInfo(info) {
  if (!userInfo.ready) {
    userInfo.userId = info.userId;
    userInfo.imUserId = ['u', userInfo.userId].join('_');
    userInfo.avatar = info.avatar;
    userInfo.nickName = info.nickName;
    userInfo.token = info.token;
    userInfo.phone = info.phone;
    userInfo.userToken = info.userToken;
    userInfo.isStaff = !!info.isStaff;
    userInfo.staffNo = info.staffNo || '';
    userInfo.staffID = info.staffID || '';
    userInfo.staffName = info.staffName || '';
    userInfo.staffCityCode = info.staffCityCode || '';
    userInfo.staffCityName = info.staffCityName || '';
    userInfo.storeID = info.storeID || '';
    userInfo.storeName = info.storeName || '';
    userInfo.regionId = info.regionId || '';
    userInfo.scopeId = info.scopeId || '';
    //staffType：部门级别（源自C管家的DEPARTMENT_NO/TWO/THREE常量），kitlib中未使用具体分级
    userInfo.staffType = info.staffType || '';
    userInfo.staffInfoVersion = info.staffInfoVersion || '';
    userInfo.ready = true;
  }
}

function saveUserInfo(userInfo) {
  setUserStorage(userInfoStorageKey, userInfo);
}

function getUserInfoStorage() {
  return getUserStorage(userInfoStorageKey);
}

function getUserInfo() {
  if (userInfo.ready) {
    return userInfo;
  } else {
    let user = getUserInfoStorage();
    if (user) {
      if (user.isStaff && user.staffInfoVersion != config.curStaffInfoVersion) {
        staff.getLoginStaffInfo(user.staffNo).then(staffRes => {
          if (staffRes) {
            user = Object.assign(user, staffRes);
            setUserInfo(user);
            saveUserInfo(user);
          } else {
            setUserInfo(user);
            saveUserInfo(user);
          }
        });
      } else {
        setUserInfo(user);
      }
      return user;
    }
  }
}

function getUserStorage(key) {
  try {
    let res = wx.getStorageInfoSync();
    if (res && res.keys) {
      let keys = res.keys;
      if (keys.indexOf(key) != -1) {
        let info = wx.getStorageSync(key);
        return Object.assign({}, info);
      }
    }
  } catch (e) {
    console.log('获取用户信息失败！');
  }
}

function setUserStorage(key, info) {
  if (!info) {
    return;
  }
  try {
    let res = wx.getStorageInfoSync();
    if (res && res.keys) {
      let keys = res.keys;
      if (keys.indexOf(key) != -1) {
        let data = wx.getStorageSync(key);
        let newInfo = Object.assign({}, data, info);
        wx.setStorageSync(key, newInfo);
      } else {
        wx.setStorageSync(key, info);
      }
    }
  } catch (e) {}
}

function getWxUserStorage() {
  return getUserStorage(wxUserStorageKey);
}

function saveWxUserInfo(wxUserInfo) {
  setUserStorage(wxUserStorageKey, wxUserInfo);
}

module.exports = {
  setUserInfo,
  saveUserInfo,
  getUserInfo,
  getWxUserInfo,
  setWxUserInfo,
  getWxUserProfile,
  saveWxUserProfile
};