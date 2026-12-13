---
title: 给序列号不是 8 位的联想拯救者手机 ( Lenovo Y70 ) 解锁 Bootloader
description: 那把序列号改成 8 位就好了
date: 2025-01-10
categories:
  - Programming
tags:
  - Android
---

# 给序列号不是 8 位的联想拯救者手机 ( Lenovo Y70 ) 解锁 Bootloader

_**岁月史书：** 笔者写这篇文章时已经是文章标注时间的将近 2 年后了，部分操作结果为编写时复现，且部分赛博内容已被时光掩埋。_

## 起因

朋友有一台吃灰的 Lenovo Y70，问我能不能给他解锁了刷个 Root。

## 折腾过程

### 更适合手机体质的 UI

首先我们打开联想官方的解锁网站 [https://m.zui.com/iunlock]。

![](./屏幕截图_20261212_154805.png){style="max-height:300px"}

笔者的电脑显示器分辨率为 2560x1600，长宽比 16x10，即使调整页面缩放，UI 仍旧纹丝不动，显然这个网页专为竖屏状态下的直板屏手机设计，并且还贴心的防止因用户调整了系统缩放而导致不同平台渲染不一致。无奈之下，笔者打开浏览器控制台启用响应式设计模式模拟手机 UI。

![](./屏幕截图_20261212_155740.png){style="max-height:600px"}

现在我们可以看见，不只是联想的手机，联想的平板也要通过这个网页进行解锁，在这里为需要解锁平板而忍受 2025 年了还没有响应式布局的国际大厂的官方网站的联想平板用户默哀一[普朗克时间](https://zh.wikipedia.org/wiki/%E6%99%AE%E6%9C%97%E5%85%8B%E6%99%82%E9%96%93)。

### 10 位甚至 8 位序列号

这里的序列号只允许输入 8 位，而笔者手上这台机器的序列号是 `ZY22GX2Z3W` 有 10 位，按照说明只输入后 8 位 `22GX2Z3W` 后，会下载一个 `sn.img`。

然后按照联想官网的教程执行 `fastboot flash unlock sn.img`，令笔者[蒙古](https://zh.wikipedia.org/wiki/%E8%92%99%E5%8F%A4%E5%9B%BD)的是出现了报错说序列号对不上。

### [非法控制计算机信息系统](https://zh.wikipedia.org/wiki/%E9%9D%9E%E6%B3%95%E8%8E%B7%E5%8F%96%E8%AE%A1%E7%AE%97%E6%9C%BA%E4%BF%A1%E6%81%AF%E7%B3%BB%E7%BB%9F%E6%95%B0%E6%8D%AE%E3%80%81%E9%9D%9E%E6%B3%95%E6%8E%A7%E5%88%B6%E8%AE%A1%E7%AE%97%E6%9C%BA%E4%BF%A1%E6%81%AF%E7%B3%BB%E7%BB%9F%E7%BD%AA)

经过一番搜索，笔者在 XDA 上找到[一篇帖子](https://xdaforums.com/t/lenovo-legion-y70-custom-roms-tested-and-working-gsis.4564839/page-10#post-89568757)，里面说通过 9008 EDL 模式修改 `fpinfo` 分区里的序列号，把 `ZY22GX2Z3W` 改成 `22GX2Z3W`。

鉴于此操作风险较高，笔者[深度求索](https://chat.deepseek.com/)了一下法律意见：

![](./屏幕截图_20261213_161202.png){style="max-height:600px"}

笔者吓得瘫坐在椅子上，仿佛看到核弹爆炸。好在追问之后：

![](./屏幕截图_20261213_162056.png){style="max-height:600px"}

看起来这样操作并不会导致笔者牢内，我们继续。

连接进入 EDL 模式的手机需要加载一个 `.elf` 文件，这个文件在手机的固件包里。经过一翻上网冲浪，笔者找到了这个：

```shell
➜  HFirmware.com_L71091_CN_SECURE_USER_Q00041.0_S_ZUI_14.0.697_ST_221216_qpst ls
​ abl.elf                       gpt_backup1.bin    metadata.img           rawprogram2.xml                           super_5.img      userdata_9.img
​ aop_devcfg.mbn                gpt_backup2.bin    multi_image.mbn        rawprogram3.xml                           super_6.img      vbmeta.img
​ aop.mbn                       gpt_backup3.bin    multi_image_qti.mbn    rawprogram4.xml                           super_7.img      vbmeta_system.img
​ apdp.mbn                      gpt_backup4.bin    NON-HLOS.bin           rawprogram5.xml                           tools.fv         vendor_boot.img
​ boot.img                      gpt_backup5.bin    patch0.xml             rawprogram_unsparse0_retain_userdata.xml  tz.mbn           vm-bootsys_1.img
​ BTFM.bin                      gpt_main0.bin      patch1.xml             rawprogram_unsparse0.xml                  uefi.elf         vm-bootsys_2.img
​ contents_retain_userdata.xml  gpt_main1.bin      patch2.xml             rawprogram_unsparse4.xml                  uefi_sec.mbn     vm-bootsys_3.img
​ contents.xml                  gpt_main2.bin      patch3.xml             recovery.img                              userdata_10.img  vm-bootsys_4.img
​ cpucp.elf                     gpt_main3.bin      patch4.xml             rtice.mbn                                 userdata_1.img   vm-bootsys_5.img
​ devcfg.mbn                    gpt_main4.bin      patch5.xml             sec.dat                                   userdata_2.img   xbl_config.elf
​ dspso.bin                     gpt_main5.bin      persist.img            shrm.elf                                  userdata_3.img   XblRamdump.elf
​ dtbo.img                      hypvm.mbn          prog_firehose_ddr.elf  storsec.mbn                               userdata_4.img   xbl_s_devprg_ns.melf
​ elabel.img                    imagefv.elf        provision_ufs.xml      super_1.img                               userdata_5.img   xbl_s.melf
​ featenabler.mbn               keymint.mbn        qupv3fw.elf            super_2.img                               userdata_6.img   zeros_5sectors.bin
​ flash_local.xml               km41.mbn           qweslicstore.bin       super_3.img                               userdata_7.img
​ gpt_backup0.bin               logfs_ufs_8mb.bin  rawprogram1.xml        super_4.img                               userdata_8.img
```

*人生自古谁无死，不幸地， HFirmware.com 已经逝世，因此无法继续与恁互动。请搜索 __L71091_CN_SECURE_USER__。*

翻阅 `https://github.com/bkerler/edl` 仓库后，笔者下意识地以为 `prog_firehose_ddr.elf` 就是要加载的这个文件，然而并不是。

再次翻看上面那篇 XDA 帖子，正确的文件为 `xbl_s_devprg_ns.melf`。

通过 QPST 或 EDL 提取出 `fpinfo` 分区后，用十六进制编辑器打开分区文件，可以看到开头就是手机的序列号：

![](./屏幕截图_20261212_164810.png)

备份一下分区文件，然后修改序列号。

![](./屏幕截图_20261212_164958.png)

把改好的分区文件通过 QPST 或 EDL 再刷回手机里，然后就可以 `fastboot flash unlock sn.img` 了。解锁完了别忘记把备份的分区刷回去。

[求根](https://zh.wikipedia.org/wiki/%E8%B6%85%E7%BA%A7%E7%94%A8%E6%88%B7)的过程就略了，懂得都懂。

## 后记

这个手机在当了朋友一段时间的摩托车车机后还是被他挂闲鱼卖了，如果哪个幸运儿看到自己手机序列号和我这里一样还装了 Magisk 可以来对号入座一下。
